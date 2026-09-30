import { NextRequest, NextResponse } from "next/server";

type AuditType = "website" | "social-media";

interface AuditRequestBody {
  auditType?: AuditType;
  firstname?: string;
  lastname?: string;
  email?: string;
  phone?: string;
  company?: string;
  auditUrl?: string;
  platform?: string;
  auditGoal?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    // =====================================================
    // READ REQUEST BODY
    // =====================================================

    const body = (await request.json()) as AuditRequestBody;

    const {
      auditType,
      firstname,
      lastname,
      email,
      phone,
      company,
      auditUrl,
      platform,
      auditGoal,
      message,
    } = body;

    // =====================================================
    // NORMALIZE VALUES
    // =====================================================

    const cleanAuditType =
      typeof auditType === "string"
        ? auditType.trim()
        : "";

    const cleanFirstname =
      typeof firstname === "string"
        ? firstname.trim()
        : "";

    const cleanLastname =
      typeof lastname === "string"
        ? lastname.trim()
        : "";

    const cleanEmail =
      typeof email === "string"
        ? email.trim()
        : "";

    const cleanPhone =
      typeof phone === "string"
        ? phone.trim()
        : "";

    const cleanCompany =
      typeof company === "string"
        ? company.trim()
        : "";

    const cleanAuditUrl =
      typeof auditUrl === "string"
        ? auditUrl.trim()
        : "";

    const cleanPlatform =
      typeof platform === "string"
        ? platform.trim()
        : "";

    const cleanAuditGoal =
      typeof auditGoal === "string"
        ? auditGoal.trim()
        : "";

    const cleanMessage =
      typeof message === "string"
        ? message.trim()
        : "";

    // =====================================================
    // VALIDATE AUDIT TYPE
    // =====================================================

    if (
      cleanAuditType !== "website" &&
      cleanAuditType !== "social-media"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select a valid audit type.",
        },
        { status: 400 }
      );
    }

    // =====================================================
    // VALIDATE REQUIRED FIELDS
    // =====================================================

    if (
      !cleanFirstname ||
      !cleanEmail ||
      !cleanPhone ||
      !cleanCompany ||
      !cleanAuditUrl ||
      !cleanAuditGoal
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // =====================================================
    // SOCIAL MEDIA AUDIT VALIDATION
    // =====================================================

    if (
      cleanAuditType === "social-media" &&
      !cleanPlatform
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please select the social media platform you want us to review.",
        },
        { status: 400 }
      );
    }

    // =====================================================
    // EMAIL VALIDATION
    // =====================================================

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // =====================================================
    // URL VALIDATION
    // =====================================================

    let auditUrlObject: URL;

    try {
      const normalizedUrl =
        /^https?:\/\//i.test(cleanAuditUrl)
          ? cleanAuditUrl
          : `https://${cleanAuditUrl}`;

      auditUrlObject = new URL(normalizedUrl);

      if (
        auditUrlObject.protocol !== "http:" &&
        auditUrlObject.protocol !== "https:"
      ) {
        throw new Error("Invalid URL protocol");
      }
    } catch {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid website or social media URL.",
        },
        { status: 400 }
      );
    }

    // =====================================================
    // GET HUBSPOT ENVIRONMENT VARIABLES
    // =====================================================

    const portalId =
      process.env.HUBSPOT_PORTAL_ID;

    const formGuid =
      process.env.HUBSPOT_AUDIT_FORM_GUID;

    if (!portalId || !formGuid) {
      console.error(
        "Missing HUBSPOT_PORTAL_ID or HUBSPOT_AUDIT_FORM_GUID"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Audit form is not configured correctly.",
        },
        { status: 500 }
      );
    }

    // =====================================================
    // HUBSPOT FORM API URL
    // =====================================================

    const hubspotUrl =
      `https://api.hsforms.com/submissions/v3/integration/submit/` +
      `${portalId}/${formGuid}`;

    // =====================================================
    // CONVERT FRONTEND AUDIT TYPE
    // TO HUBSPOT DROPDOWN VALUE
    // =====================================================

    const hubspotAuditType =
      cleanAuditType === "website"
        ? "Website Audit"
        : "Social Media Audit";

    // =====================================================
    // BUILD HUBSPOT PAYLOAD
    // =====================================================

    const hubspotFields = [
      // ---------------------------------------------------
      // CONTACT
      // ---------------------------------------------------

      {
        objectTypeId: "0-1",
        name: "firstname",
        value: cleanFirstname,
      },

      {
        objectTypeId: "0-1",
        name: "email",
        value: cleanEmail,
      },

      {
        objectTypeId: "0-1",
        name: "phone",
        value: cleanPhone,
      },

      // ---------------------------------------------------
      // COMPANY
      // ---------------------------------------------------

      {
        objectTypeId: "0-2",
        name: "name",
        value: cleanCompany,
      },

      // ---------------------------------------------------
      // AUDIT TYPE
      // Contact property: audit_type
      // ---------------------------------------------------

      {
        objectTypeId: "0-1",
        name: "audit_type",
        value: hubspotAuditType,
      },

      // ---------------------------------------------------
      // AUDIT URL
      // Contact property: audit_url
      // ---------------------------------------------------

      {
        objectTypeId: "0-1",
        name: "audit_url",
        value: auditUrlObject.toString(),
      },

      // ---------------------------------------------------
      // SOCIAL PLATFORM
      // Contact property: social_platform
      // ---------------------------------------------------

      {
        objectTypeId: "0-1",
        name: "social_platform",
        value:
          cleanAuditType === "social-media"
            ? cleanPlatform
            : "",
      },

      // ---------------------------------------------------
      // AUDIT GOAL
      // Contact property: audit_goal
      // ---------------------------------------------------

      {
        objectTypeId: "0-1",
        name: "audit_goal",
        value: cleanAuditGoal,
      },

      // ---------------------------------------------------
      // AUDIT MESSAGE
      // Contact property: audit_message
      // ---------------------------------------------------

      {
        objectTypeId: "0-1",
        name: "audit_message",
        value: cleanMessage,
      },
    ];

    // =====================================================
    // OPTIONAL LAST NAME
    // =====================================================

    if (cleanLastname) {
      hubspotFields.push({
        objectTypeId: "0-1",
        name: "lastname",
        value: cleanLastname,
      });
    }

    // =====================================================
    // FINAL HUBSPOT PAYLOAD
    // =====================================================

    const hubspotPayload = {
      fields: hubspotFields,

      context: {
        pageUri:
          request.headers.get("referer") ||
          "https://growqwiq.com/audit",

        pageName:
          cleanAuditType === "website"
            ? "Growqwiq Free Website Audit"
            : "Growqwiq Free Social Media Audit",
      },
    };

    // =====================================================
    // DEBUG LOG
    // =====================================================

    console.log(
      "Submitting Growqwiq audit form to HubSpot:",
      {
        auditType: hubspotAuditType,
        email: cleanEmail,
        company: cleanCompany,
        auditUrl: auditUrlObject.toString(),
        platform:
          cleanAuditType === "social-media"
            ? cleanPlatform
            : "",
        auditGoal: cleanAuditGoal,
      }
    );

    // =====================================================
    // SEND TO HUBSPOT
    // =====================================================

    const hubspotResponse = await fetch(
      hubspotUrl,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(
          hubspotPayload
        ),
      }
    );

    // =====================================================
    // HANDLE HUBSPOT RESPONSE
    // =====================================================

    if (!hubspotResponse.ok) {
      let hubspotError: unknown = null;

      try {
        hubspotError =
          await hubspotResponse.json();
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
          status:
            hubspotResponse.status || 500,
        }
      );
    }

    // =====================================================
    // SUCCESS
    // =====================================================

    console.log(
      "Growqwiq audit form submitted successfully."
    );

    return NextResponse.json(
      {
        success: true,
        message:
          "Your audit request has been submitted successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    // =====================================================
    // UNEXPECTED ERROR
    // =====================================================

    console.error(
      "Audit submission error:",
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