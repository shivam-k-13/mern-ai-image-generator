import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { preview } from "../assets";
import { getRandomPrompt } from "../utils";
import { FormField, Loader } from "../components";

const CreatePost = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    prompt: "",
    photo: "",
  });

  const [generatingImg, setGeneratingImg] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSurpriseMe = () => {
    const randomPrompt = getRandomPrompt(form.prompt);
    setForm({ ...form, prompt: randomPrompt });
  };

  // Generate Image
  const generateImage = async () => {
    if (!form.prompt) return alert("Please enter a prompt");

    try {
      setGeneratingImg(true);

      const response = await fetch("http://localhost:8080/api/v1/dalle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: form.prompt }),
      });

      const data = await response.json();

      if (data.photo) {
        setForm({ ...form, photo: data.photo });
      } else {
        alert("Image generation failed.");
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setGeneratingImg(false);
    }
  };

  // Submit Post
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.prompt || !form.photo) {
      return alert("Please generate an image first.");
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:8080/api/v1/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      await response.json();
      alert("Success!");
      navigate("/");
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      {/* Header */}
      <h1 className="font-extrabold text-4xl mb-3 bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
        Create an Image
      </h1>

      <p className="text-textSecondary mb-10 max-w-xl">
        Write a creative prompt and generate a stunning AI image.
      </p>

      {/* Card Container */}
      <div className="bg-card border border-borderColor rounded-xl p-6 shadow-xl">
        <form
          className="grid gap-10 md:grid-cols-[1.4fr_1fr]"
          onSubmit={handleSubmit}
        >
          {/* LEFT SIDE – FORM */}
          <div className="flex flex-col gap-5">
            <FormField
              labelName="Your Name"
              type="text"
              name="name"
              placeholder="e.g., Shivam"
              value={form.name}
              handleChange={handleChange}
            />

            <FormField
              labelName="Prompt"
              type="text"
              name="prompt"
              placeholder="A magical forest with neon glowing trees..."
              value={form.prompt}
              handleChange={handleChange}
              isSurpriseMe
              handleSurpriseMe={handleSurpriseMe}
            />

            <p className="text-xs text-textSecondary">
              Use detailed prompts for better results (lighting, style, mood).
            </p>

            <button
              type="button"
              onClick={generateImage}
              disabled={generatingImg}
              className="text-black bg-accentYellow hover:opacity-90 transition font-semibold rounded-md px-5 py-2.5"
            >
              {generatingImg ? "Generating..." : "Generate Image"}
            </button>

            <div className="pt-4 border-t border-borderColor">
              <p className="text-xs text-textSecondary mb-2">
                Once you're happy with the image, share it with the community.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-yellow-400 to-pink-400 text-black font-semibold px-5 py-2.5 rounded-md hover:opacity-90 transition"
              >
                {loading ? "Sharing..." : "Share with the Community"}
              </button>
            </div>
          </div>

          {/* RIGHT SIDE – PREVIEW */}
          <div className="flex justify-center items-start mt-5 md:mt-0">
            <div className="relative w-full max-w-sm">
              <div className="rounded-xl border border-borderColor bg-card p-3 shadow-inner">
                {form.photo ? (
                  <img
                    src={form.photo}
                    alt={form.prompt}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                ) : (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-80 object-contain opacity-40"
                  />
                )}
              </div>

              {generatingImg && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
                  <Loader />
                </div>
              )}

              <p className="text-center text-textSecondary text-xs mt-3">
                Your generated image appears here.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreatePost;
