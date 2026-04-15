import { useState } from "react";

export default function useMultiStepForm() {

    const [step, setStep] = useState(0);

    function next() {
        setStep((s) => s + 1);
    }

    function back() {
        setStep((s) => s - 1);
    }

    return {
        step,
        next,
        back
    };

}