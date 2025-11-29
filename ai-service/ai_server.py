from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import ollama
import json

app = FastAPI()

# ============================================
# 🔥 ENABLE CORS FOR FRONTEND ACCESS
# ============================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================
# 📌 REQUEST MODEL
# ============================================
class RecipeRequest(BaseModel):
    ingredients: list[str]
    cuisine: str = "indian"

# ============================================
# 🔥 HELPER — CLEAN JSON EXTRA TEXT
# ============================================
def extract_json(text):
    """Extracts valid JSON object from messy model output."""
    try:
        start = text.find("{")
        end = text.rfind("}") + 1
        return text[start:end]
    except:
        return text


# ============================================
# 🚀 MAIN AI RECIPE ENDPOINT
# ============================================
@app.post("/ai/generate")
@app.post("/ai/generate")
def generate_recipe(req: RecipeRequest):
    try:
        prompt = f"""
        You are an expert Indian chef.

        Create ONE Indian-style recipe using ONLY these ingredients:
        {", ".join(req.ingredients)}.

        Follow these strict rules:
        - DO NOT add any ingredient that is not listed
        - DO NOT hallucinate meat (like chicken) if not provided
        - DO NOT return ingredient objects. Use plain strings.
        - Instructions should be 4–8 steps, detailed.

        Return STRICT JSON ONLY (no explanation, no markdown):

        {{
          "title": "Recipe Title",
          "ingredients": ["item1", "item2"],
          "instructions": "1. Step one...\\n2. Step two..."
        }}
        """

        response = ollama.chat(
            model="qwen2:0.5b",
            messages=[{"role": "user", "content": prompt}]
        )

        raw_text = response["message"]["content"]
        cleaned = extract_json(raw_text)

        data = json.loads(cleaned)

        return {"success": True, "recipe": data}

    except json.JSONDecodeError:
        return {
            "success": False,
            "error": "INVALID_JSON_FROM_MODEL",
            "raw": raw_text
        }

    except Exception as e:
        raise HTTPException(500, str(e))

