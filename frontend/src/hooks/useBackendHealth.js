import { useState, useEffect } from "react";
import { checkHealth } from "../services/api";

export default function useBackendHealth() {
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        let active = true;

        async function check() {
            try {
                const data = await checkHealth();

                if (active) {
                    setStatus(
                        data.status === "ok"
                            ? "online"
                            : "offline"
                    );
                }
            } catch {
                if (active) {
                    setStatus("offline");
                }
            }
        }

        check();

        const interval = setInterval(check, 15000);

        return () => {
            active = false;
            clearInterval(interval);
        };
    }, []);

    return status;
}