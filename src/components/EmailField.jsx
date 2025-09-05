import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { TextField, CircularProgress } from "@mui/material";

export function EmailField( {control} ) {
    const [loading, setLoading] = useState(false);

    const validateEmail = async (value) => {
        if (!value) return `Обов'язкове поле`;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Incorrect email format";
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setLoading(false);
        if (value === "test@test.test") return "Email already exists";
        return true;
    }

    return(
        <Controller 
            name="email"
            control={control}
            rules={{ validate: validateEmail }}
            render={({field, fieldState}) => (
                <TextField 
                    {...field}
                    label="Email"
                    fullWidth
                    margin="normal"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    InputProps={{
                        endAdornment: loading && <CircularProgress size={20} />
                    }}
                />
            )}
        />
    )
}