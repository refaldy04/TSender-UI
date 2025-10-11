"use client";

import InputField from "@/components/ui/InputField";
import { useState } from "react";

export default function AirdropForm() {
  const [tokenAddress, setTokenAddress] = useState("");
  const [recipients, setRecipients] = useState("");
  const [amounts, setAmounts] = useState("");

  async function handleSubmit() {
    console.log({ tokenAddress, recipients, amounts });
  }

  return (
    <div>
      <InputField
        label="Token address"
        placeholder="0x"
        value={tokenAddress}
        onChange={(e) => setTokenAddress(e.target.value)}
      />
      <InputField
        label="Recipients"
        placeholder="0x123...,0x456...,0x789..."
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
        large
      />
      <InputField
        label="Amount"
        placeholder="100,200,300..."
        value={amounts}
        onChange={(e) => setAmounts(e.target.value)}
        large
      />
      <button onClick={handleSubmit}>Send Tokens</button>
    </div>
  );
}
