import React from "react";
import { useFieldArray, Controller } from "react-hook-form";
import { TextField, Button, Box } from "@mui/material";

export function HobbiesField( {control} ) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'hobbies'
    });

    return(
        <Box>
            <h4>Hobbi</h4>
            {fields.map((item, index) => (
                <Box key={item.id} display="flex" justifyContent="space-between" gap={2} mb={2}>
                    <Controller 
                        name={`hobbies.${index}.name`}
                        control={control}
                        rules={{ required: `Обов'язкове поле` }}
                        render={({field, fieldState}) => (
                            <TextField 
                                {...field}
                                label="Hobby name"
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />
                    <Controller 
                        name={`hobbies.${index}.duration`}
                        control={control}
                        rules={{ required: `Обов'язкове поле` }}
                        render={({field, fieldState}) => (
                            <TextField 
                                {...field}
                                label='Duration'
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />
                    <Button variant="outlined" color="error" onClick={() => remove(index)}>
                        Delete hobby
                    </Button>
                </Box>
            ))}
            <Button variant="contained" onClick={() => append({ name: "", duration: "" })}>
                Add hobby
            </Button>
        </Box>
    )
}