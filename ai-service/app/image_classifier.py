from transformers import pipeline

# Load the pretrained CLIP model once.
classifier = pipeline(
    task="zero-shot-image-classification",
    model="openai/clip-vit-base-patch32"
)

# Categories supported by CivicTrack.
CATEGORIES = [
    "a photograph of a pothole on a road",
    "a photograph of garbage dumped on a street",
    "a photograph of a broken streetlight",
    "a photograph of water leaking from a pipe",
    "a photograph of a damaged road",
    "a photograph of a blocked drainage system",
    "a photograph of another civic infrastructure problem"
]

CATEGORY_NAMES = [
    "Pothole",
    "Garbage",
    "Streetlight",
    "Water Leakage",
    "Road Damage",
    "Drainage",
    "Other"
]


def classify_image(image):
    predictions = classifier(
        image,
        candidate_labels=CATEGORIES
    )

    best_prediction = predictions[0]

    category_index = CATEGORIES.index(
        best_prediction["label"]
    )

    return {
        "predictedCategory": CATEGORY_NAMES[category_index],
        "confidence": round(
            float(best_prediction["score"]), 4
        ),
        "suggestion": (
            f"Possible {CATEGORY_NAMES[category_index]} detected"
        )
    }