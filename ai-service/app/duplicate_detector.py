
from sentence_transformers import SentenceTransformer, util

# Load the multilingual model once when the service starts.
model = SentenceTransformer(
    "paraphrase-multilingual-MiniLM-L12-v2"
)


def calculate_semantic_similarity(text1, text2):
    """
    Calculate semantic similarity between two complaint texts.
    Returns a score between 0 and 1.
    """

    if not text1 or not text2:
        return 0.0

    text1 = text1.strip()
    text2 = text2.strip()

    if not text1 or not text2:
        return 0.0

    embeddings = model.encode(
        [text1, text2],
        convert_to_tensor=True,
        normalize_embeddings=True
    )

    similarity = util.cos_sim(
        embeddings[0],
        embeddings[1]
    )

    return round(float(similarity.item()), 4)


def compare_complaints(title1, description1, title2, description2):
    """
    Compare two complaints using their titles and descriptions.
    """

    complaint1 = f"{title1}. {description1}"
    complaint2 = f"{title2}. {description2}"

    score = calculate_semantic_similarity(
        complaint1,
        complaint2
    )

    return {
        "similarity": score,
        "isPotentialDuplicate": score >= 0.70
    }
