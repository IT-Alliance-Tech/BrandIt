// src/API/contact/route.js
export async function POST(req) {
  try {
    const formData = await req.formData();

    // Convert FormData to URLSearchParams for Google Script
    const data = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      data.append(key, value);
    }

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbyDvp94k7nTVuQwtX3D9yA6D-hKo3xaQ04keDNUtFfVUoDWdXdTzCbDW9Rvjo7QOJ0ILg/exec",
      {
        method: "POST",
        body: data,
      }
    );

    const result = await response.json();

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ status: "error", message: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
