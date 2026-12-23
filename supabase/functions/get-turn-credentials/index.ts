import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("METERED_API_KEY");

    if (!apiKey) {
      throw new Error("METERED_API_KEY is not configured");
    }

    const response = await fetch(
  `https://kakashkemeet.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(apiKey)}`
);

    if (!response.ok) {
      const details = await response.text();
      console.error("Metered API error:", response.status, details);

      return new Response(
        JSON.stringify({
          error: "Metered API error",
          status: response.status,
          details
        }),
        {
          status: 502,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json"
          }
        }
      );
    }

    const iceServers = await response.json();

    return new Response(JSON.stringify({ iceServers }), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("TURN credentials error:", error);

    return new Response(
      JSON.stringify({ error: "Could not obtain TURN credentials" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});