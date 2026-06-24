"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Fadnig() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const router = useRouter();

  async function sfunction() {
    const result = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await result.json();
    console.log(data);

    if (result.ok) {
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } else {
      alert(data.error);
    }
  }
async function uploadPDF(e: React.ChangeEvent<HTMLInputElement>){
  const file = e.target.files?.[0];
  if (!file) return;
  const formData = new FormData();
  formData.append("file",file);
  const res = await fetch("/api/upload",{
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  console.log(data);


}
  return (
  <div>
    <input
      type="text"
      value={email}
      onChange={(e) => setemail(e.target.value)}
      placeholder="Enter your email"
    />

    <input
      type="password"
      value={password}
      onChange={(e) => setpassword(e.target.value)}
      placeholder="Enter your password"
    />

    <button onClick={sfunction}>Login</button>

    {/* PDF Upload */}
    <input
      type="file"
      accept="application/pdf"
      onChange={uploadPDF}
    />
  </div>
);
}