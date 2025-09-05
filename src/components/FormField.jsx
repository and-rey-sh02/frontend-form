import React from "react";
import { TextField } from "@mui/material";

export function FormField( {label, field, fieldState, select, children, disabled} ) {
    return (
        <TextField
            {...field}
            label={label}
            fullWidth
            margin="normal"
            error={!!fieldState?.error}
            select={select}
            disabled={disabled}
        >
            {children}
        </TextField>
    );
}