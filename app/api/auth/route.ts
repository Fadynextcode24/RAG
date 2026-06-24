import supabase from "../../../lib/supabaseClient";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    let { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error?.message.includes("Invalid login credentials")) {
      const signupRes = await supabase.auth.signUp({
        email,
        password,
      });

      if (signupRes.error) {
        return NextResponse.json(
          { error: signupRes.error.message },
          { status: 400 }
        );
      }

      return NextResponse.json({
        message: "Account created successfully!",
        user: signupRes.data.user,
        session: signupRes.data.session,
      });
    }

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      message: "Login successful!",
      user: data.user,
      session: data.session,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}