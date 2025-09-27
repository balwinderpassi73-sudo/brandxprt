import { type NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const consultationData = await request.json()

    const bookingData = {
      business_name: consultationData.business_name || consultationData.businessName,
      business_type: consultationData.business_type || consultationData.businessType,
      industry: consultationData.industry,
      business_stage: consultationData.business_stage || consultationData.businessStage,
      contact_name: consultationData.contact_name || consultationData.contactName,
      email: consultationData.email,
      phone: consultationData.phone,
      services: consultationData.services || [],
      budget_range: consultationData.budget_range || consultationData.budgetRange,
      timeline: consultationData.timeline,
      current_online_presence: consultationData.current_online_presence || consultationData.currentOnlinePresence || "",
      specific_requirements: consultationData.specific_requirements || consultationData.specificRequirements || "",
      preferred_contact_method:
        consultationData.preferred_contact_method || consultationData.preferredContactMethod || "email",
      status: "pending",
      notes: "",
    }

    console.log("Attempting to insert booking data:", bookingData)

    const { data, error } = await supabaseAdmin.from("consultation_bookings").insert([bookingData]).select().single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json(
        {
          error: "Failed to save consultation booking",
          details: error.message,
        },
        { status: 500 },
      )
    }

    console.log("Successfully saved booking:", data)

    console.log("🚀 NEW CONSULTATION BOOKING RECEIVED!")
    console.log("=====================================")
    console.log(`📧 Email: ${bookingData.email}`)
    console.log(`📱 Phone: ${bookingData.phone}`)
    console.log(`🏢 Business: ${bookingData.business_name}`)
    console.log(`💰 Budget: ${bookingData.budget_range}`)
    console.log(`⏰ Timeline: ${bookingData.timeline}`)
    console.log(`🛠️ Services: ${bookingData.services.join(", ")}`)
    console.log("=====================================")

    return NextResponse.json({
      success: true,
      message: "Consultation booking submitted successfully! You will be contacted within 24 hours.",
      booking_id: data.id,
      contact_info: {
        email: bookingData.email,
        phone: bookingData.phone,
        business: bookingData.business_name,
      },
    })
  } catch (error) {
    console.error("Consultation booking error:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
