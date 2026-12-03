import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const loginData = await request.json();

    const response = await fetch(`${process.env.ISHOP_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    const responseData = await response.json();

    const cookieData =cookies()
    const cookieName = "refresh_ishop_token";
    const cookieValue = responseData?.refreshToken;
    (await cookieData).set(cookieName, cookieValue);

    return NextResponse.json(responseData);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Failed to login" },
      { status: 500 }
    );
  }
}
