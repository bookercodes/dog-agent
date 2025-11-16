"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

export default function Chat() {
  const [input, setInput] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const { messages, setMessages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage({
      role: "user",
      parts: [
        ...(imageUrl.trim().length > 0
          ? [
              {
                type: "file" as const,
                mediaType: imageFile?.type || "image/png",
                url: imageUrl,
              },
            ]
          : []),
        { type: "text" as const, text: input },
      ],
    });
    setInput("");
    setImageUrl("");
    setImageFile(null);
  };

  return (
    <div>
      {imageUrl}
      <div>
        {messages.map((m) => (
          <div key={m.id}>
            <span>{m.role === "user" ? "User: " : "AI: "}</span>
            <div>
              {m.parts.map((part, i) => {
                switch (part.type) {
                  case "text":
                    return part.text;
                  case "file":
                    return (
                      <img
                        key={(part.filename || "image") + i}
                        src={part.url}
                        alt={part.filename ?? "image"}
                      />
                    );
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="image-upload">Upload Image:</label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Preview"
              style={{ maxWidth: "200px", marginTop: "10px" }}
            />
          )}
        </div>
        <div>
          <label htmlFor="image-description">Prompt:</label>
          <input
            id="image-description"
            value={input}
            placeholder="What dog is this?"
            onChange={(e) => setInput(e.currentTarget.value)}
          />
        </div>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
