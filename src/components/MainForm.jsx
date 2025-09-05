import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { Box, Button } from "@mui/material";
import { FormField } from "./FormField";
import { FrameworkVersions } from "./FrameworkSelect";
import { HobbiesField } from "./HobbiesField";
import { DateOfBirthField } from "./DateOfBirthField";
import { EmailField } from "./EmailField";

export function MainForm() {
    const methods = useForm({
        defaultValues: {
            firstName: "",
            lastName: "",
            framework: "",
            frameworkVersion: "",
            dateOfBirth: null,
            email: "",
            hobbies: []
        }
    });
 
    const onSubmit = (data) => {
        const formattedData = {
            ...data,
            dateOfBirth: data.dateOfBirth
                ? new Date(data.dateOfBirth).toLocaleDateString("en-GB")
                : null
        };
        console.log(JSON.stringify(formattedData, null, 2));
        alert("Check console for submitted data!");
    };

    return (
        <FormProvider {...methods}>
            <Box component="form" onSubmit={methods.handleSubmit(onSubmit)} sx={{ maxWidth: 600, mx: "auto" }}>
                <FormField
                    label="First Name"
                    field={methods.register("firstName", { required: "Обов'язкове поле" })}
                    fieldState={methods.formState.errors.firstName}
                />
                <FormField
                    label="Last Name"
                    field={methods.register("lastName", { required: "Обов'язкове поле" })}
                    fieldState={methods.formState.errors.lastName}
                />
                <DateOfBirthField control={methods.control} />
                {FrameworkVersions({ control: methods.control })}
                <EmailField control={methods.control} />
                <HobbiesField control={methods.control} />
                <Button type="submit" variant="contained" sx={{ display: "block", mt: 2, mx: 'auto' }}>
                    Submit
                </Button>
            </Box>
        </FormProvider>
    );
}