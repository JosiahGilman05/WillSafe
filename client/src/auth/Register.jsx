import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../shared/hooks/useForm";

import { registerUser } from "./auth.client";

const Register = () => {
    const navigate = useNavigate();

    const form = useForm({});
    
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            if (error) {
                setError(null);
            }

            const user = await registerUser(
                form.data
            );

            navigate("/login");
        } catch (err) {
            setError(err.code);
        }
    };

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <select
                    id="type"
                    value={form.data.type || "select"}
                    onChange={
                        (e) => form.updateField(["type"], e)
                    }
                >
                    <option value={null}>select</option>
                    <option value="firm">firm</option>
                    <option value="attorney">attorney</option>
                    <option value="other">other</option>
                </select>

                {form.data.type === "firm" &&
                    <input
                        id="name"
                        placeholder="Name"
                        onChange={
                            (e) => form.updateField(["displayName"], e)
                        }
                    />
                }

                {form.data.type === "attorney" &&
                    <div>
                        <input
                            id="first"
                            placeholder="First"
                            onChange={
                                (e) => form.updateField(["structuredName", "first"], e)
                            }
                        />
                        <input
                            id="last"
                            placeholder="Last"
                            onChange={
                                (e) => form.updateField(["structuredName", "last"], e)
                            }
                        />
                    </div>
                }

                <input
                    type="email"
                    placeholder="Email"
                    onChange={
                        (e) => form.updateField(["email"], e)
                    }
                />
                {error === "EMAIL_TAKEN" &&
                    <p>Email is already registered to an account</p>
                }

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={
                        (e) => form.updateField(["password"], e)
                    }
                />

                <button type="submit">
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;