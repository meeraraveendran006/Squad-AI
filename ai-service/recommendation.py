import math

def calculate_distance(lat1, lon1, lat2, lon2):
    # Haversine distance formula (in km)
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlon / 2) ** 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

def score_volunteer(candidate, event):
    # 1. Flexible Skill Match Score (0.0 to 1.0)
    req_skills = set(s.lower().strip() for s in event.get("requiredSkills", []))
    cand_skills = set(s.lower().strip() for s in candidate.get("skills", []))
    
    if req_skills:
        # Substring check so partial words like "medical" match "basic medical knowledge"
        matches = sum(1 for req in req_skills if any(req in cand or cand in req for cand in cand_skills))
        skill_overlap = matches / len(req_skills)
    else:
        skill_overlap = 1.0

    # 2. Distance Score (0.0 to 1.0, decays over 30km)
    c_loc = candidate.get("location", {"lat": 28.6139, "lng": 77.2090})
    e_loc = event.get("location", {"lat": 28.6139, "lng": 77.2090})
    dist_km = calculate_distance(c_loc.get("lat", 28.6), c_loc.get("lng", 77.2),
                                 e_loc.get("lat", 28.6), e_loc.get("lng", 77.2))
    distance_score = max(0.0, 1.0 - (dist_km / 30.0))

    # 3. Availability Score (0.0 to 1.0)
    avail = candidate.get("availability", {})
    avail_score = 1.0 if avail.get("weekends", True) else 0.5

    # 4. Reliability Score (0.0 to 1.0)
    rel_score = float(candidate.get("reliabilityScore", 100)) / 100.0

    # Multi-Factor Weighted Scoring Formula:
    # 40% Skills + 25% Distance + 20% Availability + 15% Reliability
    total_score = (
        (0.40 * skill_overlap) +
        (0.25 * distance_score) +
        (0.20 * avail_score) +
        (0.15 * rel_score)
    )

    return {
        "volunteerId": candidate["id"],
        "name": candidate["name"],
        "matchPercentage": round(total_score * 100, 1),
        "breakdown": {
            "skillMatch": round(skill_overlap * 100, 1),
            "distanceKm": round(dist_km, 1),
            "reliability": round(rel_score * 100, 1)
        }
    }

def rank_squad(candidates, event):
    scored = [score_volunteer(c, event) for c in candidates]
    # Sort descending by highest match percentage
    scored.sort(key=lambda x: x["matchPercentage"], reverse=True)
    return scored[:event.get("requiredSquadSize", 5)]