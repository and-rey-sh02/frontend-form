import React from "react";
import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

export function DateOfBirthField( {control} ) {
    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Controller 
                name="dateOfBirth"
                control={control}
                rules={{ required: `Обов'язкове поле` }}
                render={({field, fieldState}) => (
                    <DatePicker 
                        label="Date of Birth"
                        value={field.value || null}
                        onChange={(date) => field.onChange(date)}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                margin="normal"
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                            />
                        )}
                        sx={{ width: "100%" }}
                    />
                )}
            />
        </LocalizationProvider>
    )
}