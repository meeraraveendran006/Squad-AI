const Event = require('../models/Event');
const User = require('../models/User');
const axios = require('axios');

// Get all events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json({ events });
  } catch (error) {
    console.error('Get Events Error:', error);
    res.status(500).json({ message: 'Server error retrieving events' });
  }
};

// Create a new event
exports.createEvent = async (req, res) => {
  try {
    const { title, description, requiredSkills, volunteersNeeded, eventDate, date, location } = req.body;

    const event = await Event.create({
      title,
      description,
      requiredSkills: requiredSkills || [],
      volunteersNeeded: volunteersNeeded || 3,
      eventDate: eventDate || date || new Date(),
      date: date || eventDate || new Date(),
      ngoId: req.user?._id,
      createdBy: req.user?._id,
      location: location || { lat: 12.9716, lon: 77.5946, address: 'Bangalore' },
    });

    res.status(201).json({ success: true, event });
  } catch (error) {
    console.error('Create Event Error:', error);
    res.status(500).json({ message: error.message || 'Server error creating event' });
  }
};

// AI Squad Recommendation (strictly real volunteers)
exports.recommendSquad = async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Query real volunteers from MongoDB (excluding any mock emails)
    const volunteers = await User.find({
      role: 'volunteer',
      email: { $nin: ['rohan@test.com', 'ananya@test.com', 'kabir@test.com'] }
    });

    // If no real volunteers are registered yet, return empty list
    if (!volunteers || volunteers.length === 0) {
      return res.json({
        success: true,
        recommendation: [],
        message: 'No registered volunteers found in database.'
      });
    }

    // Try calling FastAPI AI microservice
    try {
      const response = await axios.post('http://127.0.0.1:8000/recommend', {
        event: {
          id: event._id.toString(),
          title: event.title,
          required_skills: event.requiredSkills,
          lat: event.location?.lat || 12.9716,
          lon: event.location?.lon || 77.5946,
        },
        volunteers: volunteers.map((v) => ({
          id: v._id.toString(),
          name: v.name,
          skills: v.skills || [],
          lat: v.location?.lat || 12.9716,
          lon: v.location?.lon || 77.5946,
          reliability_score: v.reliabilityScore || 100,
        })),
        top_k: event.volunteersNeeded || 5,
      });

      return res.json({ success: true, recommendation: response.data });
    } catch (aiErr) {
      // Calculate match score based only on real volunteer data
      const scoredVolunteers = volunteers.map((v) => {
        const userSkills = (v.skills || []).map((s) => s.toLowerCase());
        const eventSkills = (event.requiredSkills || []).map((s) => s.toLowerCase());

        let matches = 0;
        eventSkills.forEach((reqSkill) => {
          if (userSkills.some((s) => s.includes(reqSkill) || reqSkill.includes(s))) {
            matches += 1;
          }
        });

        const score = eventSkills.length > 0 ? 0.6 + (matches / eventSkills.length) * 0.38 : 0.85;

        return {
          id: v._id,
          name: v.name,
          composite_score: Math.min(score, 0.98),
        };
      });

      scoredVolunteers.sort((a, b) => b.composite_score - a.composite_score);
      return res.json({
        success: true,
        recommendation: scoredVolunteers.slice(0, event.volunteersNeeded || 5),
      });
    }
  } catch (error) {
    console.error('Recommend Squad Error:', error);
    res.status(500).json({ message: 'Recommendation error' });
  }
};