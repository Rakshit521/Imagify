import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";

const Tools = () => {
  const navigate = useNavigate();

  const tools = [
    {
      id: "text-to-image",
      icon: "✨",
      title: "Text to Image",
      description: "Generate stunning images from text descriptions using AI",
      gradient: "from-blue-500 to-cyan-500",
      path: "/text-to-image",
    },
    {
      id: "remove-bg",
      icon: "🎭",
      title: "Remove Background",
      description: "Automatically remove backgrounds from your images",
      gradient: "from-purple-500 to-pink-500",
      path: "/remove-bg",
    },
    {
      id: "uncrop",
      icon: "🖼️",
      title: "Uncrop / Extend",
      description: "Extend your images beyond their original boundaries",
      gradient: "from-orange-500 to-red-500",
      path: "/uncrop",
    },
    {
      id: "upscale",
      icon: "📐",
      title: "Upscale Image",
      description: "Increase image resolution without losing quality",
      gradient: "from-green-500 to-emerald-500",
      path: "/upscale",
    },
  ];

  return (
    <div className="min-h-[85vh] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.3em] text-purple-600 shadow-sm mb-6">
            🛠️ AI Tools
          </span>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 leading-tight">
            Choose Your AI Tool
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Select from our powerful AI-powered image tools to transform your creative vision into reality
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <Card
              key={tool.id}
              onClick={() => navigate(tool.path)}
              className="group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-purple-300 bg-gradient-to-br from-white to-gray-50"
            >
              <CardHeader>
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {tool.icon}
                </div>
                <CardTitle className="text-xl mb-2">{tool.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className={`h-1 w-full bg-gradient-to-r ${tool.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Get Started</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 p-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl border-2 border-purple-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-purple-800 mb-2">
                💡 How It Works
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Each tool uses 1 credit per operation. Choose your tool, upload or describe your image, and let AI do the magic!
              </p>
            </div>
            <button
              onClick={() => navigate("/buy")}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              Get More Credits
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;
