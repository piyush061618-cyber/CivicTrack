from fastapi import FastAPI, UploadFile, File, HTTPException
from PIL import Image, UnidentifiedImageError
from io import BytesIO
from pydantic import BaseModel
from app.duplicate_detector import compare_complaints
from app.image_classifier import classify_image

app = FastAPI(
    title="CivicTrack AI Service",
    description="AI-powered civic complaint image classification",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "CivicTrack AI Service is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "CivicTrack Image Classification"
    }


@app.post("/classify-image")
async def classify_complaint_image(
    file: UploadFile = File(...)
):
    # Accept only supported image formats.
    if file.content_type not in [
        "image/jpeg",
        "image/png",
        "image/webp"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Please upload a JPG, PNG, or WEBP image."
        )

    try:
        contents = await file.read()

        if len(contents) > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=413,
                detail="Image size must be below 10 MB."
            )

        image = Image.open(BytesIO(contents)).convert("RGB")

        result = classify_image(image)

        return {
            "success": True,
            "data": result
        }

    except UnidentifiedImageError:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid image."
        )

    except HTTPException:
        raise

    except Exception as error:
        print("Image classification error:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to classify the image."
        )


class ComplaintComparisonRequest(BaseModel):
    title1: str
    description1: str
    title2: str
    description2: str


@app.post("/compare-complaints")
async def compare_complaints_endpoint(
    request: ComplaintComparisonRequest
):
    try:
        result = compare_complaints(
            request.title1,
            request.description1,
            request.title2,
            request.description2
        )

        return {
            "success": True,
            "data": result
        }

    except Exception as error:
        print("Duplicate detection error:", str(error))

        return {
            "success": False,
            "message": "Duplicate comparison failed"
        }
