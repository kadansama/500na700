"use client";

import { useState } from "react";
import { Button } from "../button";
import { ContactModal } from "../contactModal";

export const FormBtn = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsModalOpen(true)}>
                Связаться с нами
            </Button>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    )
}