import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

const Search = () => {
    const navigate = useNavigate();

    const { user } = useContext(AuthContext);
    
    const [form, setForm] = useState({
        name: "",
        addresses: [],
        requestName: "",
        requestPhNo: "",
        resquestEmail: "",
    });
    
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/search",
                form
            );
        } catch (error) {
            console.error(error);

            alert("Failed to submit form");
        }
    };
    return (
        <div>

        </div>
    );
};

export default Search;