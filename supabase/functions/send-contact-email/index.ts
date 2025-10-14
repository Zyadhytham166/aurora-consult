import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, company, service, message }: ContactEmailRequest = await req.json();

    console.log("Sending contact form email from:", email);

    // Send email using Resend API
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "DTConsult Contact <onboarding@resend.dev>",
        to: ["aalkashif@dtc-sa.org"],
        reply_to: email,
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #10b981; border-bottom: 2px solid #10b981; padding-bottom: 10px;">
              New Contact Form Submission
            </h1>
            
            <div style="margin: 20px 0;">
              <h2 style="color: #333; font-size: 18px;">Contact Information</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold; width: 150px;">Name:</td>
                  <td style="padding: 8px; background-color: #fff;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">Email:</td>
                  <td style="padding: 8px; background-color: #fff;">${email}</td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">Phone:</td>
                  <td style="padding: 8px; background-color: #fff;">${phone}</td>
                </tr>
                ` : ''}
                ${company ? `
                <tr>
                  <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">Company:</td>
                  <td style="padding: 8px; background-color: #fff;">${company}</td>
                </tr>
                ` : ''}
                ${service ? `
                <tr>
                  <td style="padding: 8px; background-color: #f5f5f5; font-weight: bold;">Service Interest:</td>
                  <td style="padding: 8px; background-color: #fff;">${service}</td>
                </tr>
                ` : ''}
              </table>
            </div>

            <div style="margin: 20px 0;">
              <h2 style="color: #333; font-size: 18px;">Message</h2>
              <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #10b981; border-radius: 4px;">
                ${message.replace(/\n/g, '<br>')}
              </div>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; color: #666; font-size: 12px;">
              <p>This email was sent from the DTConsult website contact form.</p>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const error = await emailResponse.text();
      console.error("Resend API error:", error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const data = await emailResponse.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
