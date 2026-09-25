import { NextRequest, NextResponse } from "next/server";

type HubSpotField = {
  objectTypeId: string;
  name: string;
  value: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      firstname,
      lastname,
      email,
      phone,
      company,
      service,
      budget,
      message,
    } = body;

    if (!firstname || !email || !phone|| !service || !message) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please fill in all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const portalId = process.env.HUBSPOT_PORTAL_ID;
    const formGuid = process.env.HUBSPOT_FORM_GUID;

    if (!portalId || !formGuid) {
      console.error(
        "Missing HUBSPOT_PORTAL_ID or HUBSPOT_FORM_GUID"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "HubSpot configuration is missing.",
        },
        {
          status: 500,
        }
      );
    }

    const fields: HubSpotField[] = [
      {
        objectTypeId: "0-1",
        name: "firstname",
        value: firstname,
      },
      {
        objectTypeId: "0-1",
        name: "lastname",
        value: lastname || "",
      },
      {
        objectTypeId: "0-1",
        name: "email",
        value: email,
      },
      {
        objectTypeId: "0-1",
        name: "phone",
        value: phone || "",
      },
      {
        objectTypeId: "0-1",
        name: "company",
        value: company || "",
      },
      {
        objectTypeId: "0-1",
        name: "service",
        value: service,
      },
      {
        objectTypeId: "0-1",
        name: "budget",
        value: budget || "",
      },
      {
        objectTypeId: "0-1",
        name: "message",
        value: message,
      },
    ];

    const hubspotResponse = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          fields,
          context: {
            pageUri: request.headers.get("referer") || "",
            pageName: "Growqwiq Project Inquiry",
          },
        }),
      }
    );

    const result = await hubspotResponse.json();

    if (!hubspotResponse.ok) {
      console.error(
        "HubSpot submission error:",
        result
      );

      return NextResponse.json(
        {
          success: false,
          message:
            result?.errors?.[0]?.message ||
            result?.message ||
            "Unable to submit to HubSpot.",
        },
        {
          status: hubspotResponse.status,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your project inquiry has been submitted.",
    });
  } catch (error) {
    console.error(
      "HubSpot API error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting the form.",
      },
      {
        status: 500,
      }
    );
  }
}