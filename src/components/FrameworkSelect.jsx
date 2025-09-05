import React, { useEffect, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { FormField } from "./FormField";
import { MenuItem } from "@mui/material";

const FRAMEWORK_VERSIONS = {
  angular: ["1.1.1", "1.2.1", "1.3.3"],
  react: ["2.1.2", "3.2.4", "4.3.1"],
  vue: ["3.3.1", "5.2.1", "5.1.3"],
};

export function FrameworkVersions( {control} ) {
    const framework = useWatch( {control, name: 'framework'} );
    const [version, setVersion] = useState([]);

    useEffect(() => {
        setVersion(framework ? FRAMEWORK_VERSIONS[framework] : []);
    }, [framework])

    return(
        <>
            <Controller
                name="framework"
                control={control}
                rules={{required: `Обов'язкове поле`}}
                render={({field, fieldState}) => (
                    <FormField 
                        label='FE technology' 
                        field={field} 
                        fieldState={fieldState} 
                        select>
                            <MenuItem value="angular">Angular</MenuItem>
                            <MenuItem value="react">React</MenuItem>
                            <MenuItem value="vue">Vue</MenuItem>
                    </FormField>
                )}
            />
            <Controller
                name="frameworkVersion"
                control={control}
                rules={{required: `Обов'язкове поле`}}
                render={({field, fieldState}) =>(
                    <FormField 
                        label='FE technology version'
                        field={field}
                        fieldState={fieldState}
                        select
                        disabled={!framework}
                        >
                            {version.map((v) =>(
                                <MenuItem key={v} value={v}>
                                    {v}
                                </MenuItem>
                            ))}
                    </FormField>
                )}
            />
        </>
    );
}