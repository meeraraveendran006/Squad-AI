import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib

print("Step 1: Generating synthetic historical volunteer response data...")

# Set random seed for reproducible results
np.random.seed(42)
num_samples = 1000

# Feature 1: Skill Match Score (0.0 to 1.0 -> 0% to 100% skill match)
skill_match_score = np.random.uniform(0.2, 1.0, num_samples)

# Feature 2: Distance to drive in km (0.5 km to 30.0 km)
distance_km = np.random.uniform(0.5, 30.0, num_samples)

# Feature 3: Past drives completed by volunteer (0 to 50 drives)
past_drives = np.random.randint(0, 50, num_samples)

# Define Logic for Target Variable (Accepted: 1, Declined: 0)
# High skill match, low distance, and high past participation lead to acceptance
probability = (
    (skill_match_score * 0.5) +
    ((30 - distance_km) / 30 * 0.3) +
    (np.minimum(past_drives, 25) / 25 * 0.2)
)

# Convert probability into binary labels (1 = Accepted, 0 = Declined)
accepted = (probability > 0.55).astype(int)

# Create DataFrame
df = pd.DataFrame({
    'skill_match_score': skill_match_score,
    'distance_km': distance_km,
    'past_drives': past_drives,
    'accepted': accepted
})

print(f"Dataset created with {num_samples} records.")

# Step 2: Split Features (X) and Target (y)
X = df[['skill_match_score', 'distance_km', 'past_drives']]
y = df['accepted']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Step 3: Train Random Forest Classifier
print("Step 2: Training Random Forest Classifier...")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

accuracy = model.score(X_test, y_test)
print(f"Model Training Complete! Accuracy: {accuracy * 100:.2f}%")

# Step 4: Save the Trained Model File
joblib.dump(model, 'volunteer_matcher.pkl')
print("✅ Saved trained model to 'volunteer_matcher.pkl'")