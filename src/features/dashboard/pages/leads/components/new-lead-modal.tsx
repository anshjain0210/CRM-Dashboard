"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Label } from "@/components/ui/label";

export function NewLeadModal({ open, onClose, onSave, nextLeadId }: any) {
  const [formData, setFormData] = useState({
    leadNumber: nextLeadId,
    fullName: "",
    email: "",
    company: "",
    phone: "",
    source: "",
    value: "",
    status: "new",
  });


  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Lead</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Lead ID (Auto Generated)</Label>
            <Input value={formData.leadNumber} disabled />
          </div>

          <Input name="fullName" placeholder="Full Name" onChange={handleChange} />
          <Input name="email" placeholder="Email" onChange={handleChange} />
          <Input name="company" placeholder="Company" onChange={handleChange} />
          <Input name="phone" placeholder="Phone Number" onChange={handleChange} />

          <Input name="source" placeholder="Source (e.g. website, referral)" onChange={handleChange} />

          <Input
            name="value"
            placeholder="Potential Value (in ₹)"
            type="number"
            onChange={handleChange}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save Lead</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
