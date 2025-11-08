"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CustomerStatus } from "../types/customer";

interface AddCustomerModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (customer: any) => void;
}

export function AddCustomerModal({ open, onClose, onSave }: AddCustomerModalProps) {
    const [formData, setFormData] = useState({
        customerNumber: "",
        fullName: "",
        email: "",
        phone: "",
        company: "",
        location: "",
        status: "active" as CustomerStatus,
    });

    // 🔢 Auto-generate customer ID
    const generateCustomerId = () => `CUST-${Math.floor(100000 + Math.random() * 900000)}`;

    const handleSubmit = () => {
        if (!formData.fullName || !formData.email) {
            alert("Name and Email are required");
            return;
        }

        onSave({
            ...formData,
            customerNumber: generateCustomerId(),
            dateJoined: new Date().toISOString(),
            totalSpent: 0,
            lastPurchase: "",
        });

        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Customer</DialogTitle>
                </DialogHeader>

                <div className="grid gap-4">
                    <div>
                        <Label>Full Name</Label>
                        <Input value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} />
                    </div>
                    <div>
                        <Label>Email</Label>
                        <Input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div>
                        <Label>Phone</Label>
                        <Input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                    </div>
                    <div>
                        <Label>Company</Label>
                        <Input value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
                    </div>
                    <div>
                        <Label>Location</Label>
                        <Input value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSubmit}>Save</Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
