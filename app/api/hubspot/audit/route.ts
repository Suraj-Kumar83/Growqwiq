import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      firstname,
      email,
      phone,
      company,
      website,
    } = body;

    // -----------------------------------
    // Validate required fields
    // -----------------------------------
    if (!firstname || !email || !phone || !company || !website) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // -----------------------------------
    // Validate email
    // -----------------------------------
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(String(email).trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // -----------------------------------
    // Validate website URL
    // -----------------------------------
    let websiteUrl: URL;

    try {
      websiteUrl = new URL(
        String(website).trim().startsWith("http://") ||
          String(website).trim().startsWith("https://")
          ? String(website).trim()
          : `https://${String(website).trim()}`
      );
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid website URL.",
        },
        { status: 400 }
      );
    }

    // -----------------------------------
    // Get HubSpot environment variables
    // -----------------------------------
    const portalId = process.env.HUBSPOT_PORTAL_ID;
    const formGuid = process.env.HUBSPOT_AUDIT_FORM_GUID;

    if (!portalId || !formGuid) {
      console.error(
        "Missing HUBSPOT_PORTAL_ID or HUBSPOT_AUDIT_FORM_GUID"
      );

      return NextResponse.json(
        {
          success: false,
          message: "Audit form is not configured correctly.",
        },
        { status: 500 }
      );
    }

    // -----------------------------------
    // HubSpot Forms API URL
    // -----------------------------------
    const hubspotUrl =
      `https://api.hsforms.com/submissions/v3/integration/submit/` +
      `${portalId}/${formGuid}`;

    // -----------------------------------
    // HubSpot submission
    // -----------------------------------
    const hubspotPayload = {
      fields: [
        // CONTACT
        {
          objectTypeId: "0-1",
          name: "firstname",
          value: String(firstname).trim(),
        },

        {
          objectTypeId: "0-1",
          name: "email",
          value: String(email).trim(),
        },

        {
          objectTypeId: "0-1",
          name: "phone",
          value: String(phone).trim(),
        },

        // WEBSITE
        {
          objectTypeId: "0-1",
          name: "website",
          value: websiteUrl.toString(),
        },

        // COMPANY
        {
          objectTypeId: "0-2",
          name: "name",
          value: String(company).trim(),
        },
      ],

      context: {
        pageUri:
          request.headers.get("referer") ||
          "https://growqwiq.com/audit",

        pageName: "Growqwiq Free Website Audit",
      },
    };

    console.log(
      "Submitting Growqwiq audit form to HubSpot..."
    );

    // -----------------------------------
    // Send to HubSpot
    // -----------------------------------
    const hubspotResponse = await fetch(hubspotUrl, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(hubspotPayload),
    });

    // -----------------------------------
    // Handle HubSpot error
    // -----------------------------------
    if (!hubspotResponse.ok) {
      let hubspotError: unknown = null;

      try {
        hubspotError = await hubspotResponse.json();
      } catch {
        hubspotError = null;
      }

      console.error(
        "HubSpot audit form error:",
        hubspotError
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "We couldn't submit your audit request right now. Please try again.",
        },
        {
          status: hubspotResponse.status || 500,
        }
      );
    }

    // -----------------------------------
    // Success
    // -----------------------------------
    console.log(
      "Growqwiq audit form submitted successfully."
    );

    return NextResponse.json(
      {
        success: true,
        message:
          "Your free website audit request has been submitted successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Website audit submission error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}