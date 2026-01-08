import { Field, useFormikContext } from "formik";
import { useEffect, useState } from "react";

export default function FieldGroup({
  field,
  errors,
  showLabel = true,
  nested = false,
}) {
  const [inFocus, setInFocus] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [inputHasValue, setInputHasValue] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [labelVisible, setLabelVisible] = useState(true);
  const [isHidden, setIsHidden] = useState(false);
  const { values } = useFormikContext();
  const [conditionals, setConditionals] = useState(
    field.conditions ? JSON.parse(field.conditions) : null,
  );
  const [showField, setShowField] = useState(true);

  useEffect(() => {
    if (inFocus || inputValue !== "") {
      setInputHasValue(true);
    } else {
      setInputHasValue(false);
    }
  }, [inFocus, inputValue]);

  useEffect(() => {
    if (errors && errors[field.handle]) {
      setHasError(true);
    } else {
      setHasError(false);
    }
  }, [errors, field.handle]);

  useEffect(() => {
    if (field.typeName == "Field_Agree" || field.typeName == "Field_Hidden") {
      setLabelVisible(false);
    } else {
      setLabelVisible(showLabel);
    }
    if (field.typeName == "Field_Hidden") {
      setIsHidden(true);
    }

    if (field.labelPosition) {
      let position = field.labelPosition.replace("\\");
    }

    if (field.labelPosition == `verbb\\formie\\positions\\Hidden`) {
      setLabelVisible(false);
    }
  }, [showLabel, field, labelVisible, setLabelVisible, setIsHidden]);

  const evaluateCondition = (condition, fieldValue) => {
    // Convert both fieldValue and condition.value to comparable formats
    // if they are meant to be compared as numbers.
    let conditionValue = condition.value;
    if (condition.condition === ">" || condition.condition === "<") {
      if (!isNaN(fieldValue) && !isNaN(conditionValue)) {
        fieldValue = parseFloat(fieldValue);
        conditionValue = parseFloat(conditionValue);
      }
    }

    switch (condition.condition) {
      case "=":
        return fieldValue === conditionValue;
      case "!=":
        return fieldValue !== conditionValue;
      case ">":
        return fieldValue > conditionValue;
      case "<":
        return fieldValue < conditionValue;
      case "contains":
        return (
          typeof fieldValue === "string" && fieldValue.includes(conditionValue)
        );
      case "startsWith":
        return (
          typeof fieldValue === "string" &&
          fieldValue.startsWith(conditionValue)
        );
      case "endsWith":
        return (
          typeof fieldValue === "string" && fieldValue.endsWith(conditionValue)
        );
      default:
        return false; // Handle unknown conditions
    }
  };

  const shouldShowField = () => {
    if (!conditionals) return;
    if (conditionals.conditions.length == 0) return;

    const { showRule, conditionRule, conditions } = conditionals;

    const fieldValues = conditions.map((condition) => {
      const fieldValue = values[condition.field.replace(/{|}/g, "")];
      return evaluateCondition(condition, fieldValue);
    });

    let meetsConditions = false;
    if (conditionRule === "all") {
      meetsConditions = fieldValues.every(Boolean);
    } else if (conditionRule === "any") {
      meetsConditions = fieldValues.some(Boolean);
    }

    // Invert the condition if the rule is to "hide"
    if (showRule === "hide") {
      meetsConditions = !meetsConditions;
    }

    return meetsConditions;
  };

  useEffect(() => {
    if (!conditionals) return;
    if (conditionals.conditions.length == 0) return;

    const show = shouldShowField();
    setShowField(show);
  }, [values, conditionals]);

  const inputStyle = `block w-full border p-3 focus:outline-none focus:border-orange ${
    hasError ? "border-red-500" : "border-black"
  } `;

  const labelCss = () => {
    switch (field.typeName) {
      case "Field_MultiLineText":
      case "Field_Radio":
        return `font-semibold text-limed-spruce uppercase block w-full`;
      case "Field_Dropdown":
        return `font-semibold text-limed-spruce uppercase block w-full`;
      default:
        return `font-semibold text-limed-spruce`;
        break;
    }
  };

  const instructionsCss = () => {
    switch (field.typeName) {
      case "Field_MultiLineText":
        return `italic font-normal mb-4 mr-2`;
        break;
      default:
        return "ml-1 italic font-normal";
        break;
    }
  };

  const renderField = () => {
    switch (field.typeName) {
      case "FormieCsrfTokenType":
        return (
          <div key={field.id} className="hidden">
            <input type="text" name="" id="" />
          </div>
        );
      case "Field_SingleLineText":
      case "Field_Phone":
      case "Field_Hidden":
        return (
          <Field
            type="text"
            id={field.handle}
            name={field.handle}
            className={`${inputStyle} ${
              field.typeName == "Field_Hidden" ? "!hidden" : ""
            }`}
            placeholder={field.placeholder}
            onFocus={() => {
              setInFocus(true);
            }}
            onBlur={() => {
              setInFocus(false);
            }}
            onKeyUp={() => {
              setInputValue(event.target.value);
            }}
          />
        );
      case "Field_Number":
        return (
          <Field
            type="number"
            id={field.handle}
            name={field.handle}
            className={inputStyle}
            onFocus={() => {
              setInFocus(true);
            }}
            onBlur={() => {
              setInFocus(false);
            }}
            onKeyUp={() => {
              setInputValue(event.target.value);
            }}
          />
        );
      case "Field_Email":
        return (
          <Field
            type="email"
            id={field.handle}
            name={field.handle}
            className={inputStyle}
            onFocus={() => {
              setInFocus(true);
            }}
            onBlur={() => {
              setInFocus(false);
            }}
            onKeyUp={() => {
              setInputValue(event.target.value);
            }}
            placeholder={field.placeholder}
          />
        );
      case "Field_Email":
        return (
          <Field
            type="email"
            id={field.handle}
            name={field.handle}
            className={inputStyle}
            onFocus={() => {
              setInFocus(true);
            }}
            onBlur={() => {
              setInFocus(false);
            }}
            onKeyUp={() => {
              setInputValue(event.target.value);
            }}
          />
        );
      case "Field_Dropdown":
        return (
          <Field
            as="select"
            id={field.handle}
            name={field.handle}
            className={inputStyle}
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Field>
        );
      case "Field_MultiLineText":
        return (
          <Field
            as="textarea"
            id={field.handle}
            name={field.handle}
            className={inputStyle}
            rows={6}
          />
        );
      case "Field_Radio":
        return (
          <>
            <div role="group" aria-labelledby="checkbox-group">
              {field.options.map((option, i) => (
                <label key={i} className="my-2 block text-lg font-bold">
                  <Field
                    type="radio"
                    name={field.handle}
                    value={option.value}
                    className="mr-2"
                  />
                  {option.value}
                </label>
              ))}
            </div>
          </>
        );
      case "Field_Agree":
        // console.log(field);
        return (
          <>
            <div className="font-bold">{field.label}</div>
            <label className="inline-flex items-center text-lg font-medium">
              <Field type="checkbox" name={field.handle} required={true} />
              <span
                className="ml-2"
                dangerouslySetInnerHTML={{ __html: field.descriptionHtml }}
              ></span>
            </label>
          </>
        );
      case "Field_Name":
        const firstNameName = `[${field.handle}][firstName]`;
        const middleName = `[${field.handle}][middleName]`;
        const lastNameName = `[${field.handle}][lastName]`;

        const firstNameField = {
          typeName: "Field_SingleLineText",
          handle: firstNameName,
          placeholder: field.firstNamePlaceholder,
          label: field.firstNameLabel,
          required: field.firstNameRequired,
        };

        const middleNameField = {
          typeName: "Field_SingleLineText",
          handle: middleName,
          placeholder: field.middleNamePlaceholder,
          label: field.middleNameLabel,
          required: field.middleNameRequired,
        };

        const lastNameField = {
          typeName: "Field_SingleLineText",
          handle: lastNameName,
          placeholder: field.lastNamePlaceholder,
          label: field.lastNameLabel,
          required: field.lastNameRequired,
        };

        const yourNameField = {
          typeName: "Field_SingleLineText",
          handle: lastNameName,
          placeholder: field.placeholder,
          label: field.label,
          required: field.required,
        };

        return (
          <div className="sm:-mx-2 sm:flex">
            {field.useMultipleFields && (
              <>
                {field.firstNameEnabled && (
                  <div className="sm:flex-1 sm:px-2">
                    <FieldGroup field={firstNameField} nested={true} />
                  </div>
                )}
                {field.middleNameEnabled && (
                  <div className="sm:flex-1 sm:px-2">
                    <FieldGroup field={middleNameField} nested={true} />
                  </div>
                )}
                {field.lastNameEnabled && (
                  <div className="sm:flex-1 sm:px-2">
                    <FieldGroup field={lastNameField} nested={true} />
                  </div>
                )}
              </>
            )}
            {!field.useMultipleFields && (
              <div className="sm:flex-1 sm:px-2">
                <FieldGroup
                  field={yourNameField}
                  showLabel={false}
                  nested={true}
                />
              </div>
            )}
          </div>
        );
      case "Field_Address":
        const address1Name = `[${field.handle}][address1]`;
        const address2Name = `[${field.handle}][address2]`;
        const address3Name = `[${field.handle}][address3]`;
        const cityName = `[${field.handle}][city]`;
        const stateName = `[${field.handle}][state]`;
        const zipName = `[${field.handle}][zip]`;
        const countryName = `[${field.handle}][country]`;

        const address1Field = {
          typeName: "Field_SingleLineText",
          handle: address1Name,
          placeholder: field.address1Placeholder,
          label: field.address1Label,
          required: field.address1Required,
        };

        const address2Field = {
          typeName: "Field_SingleLineText",
          handle: address2Name,
          placeholder: field.address2Placeholder,
          label: field.address2Label,
          required: field.address2Required,
        };

        const address3Field = {
          typeName: "Field_SingleLineText",
          handle: address3Name,
          placeholder: field.address3Placeholder,
          label: field.address3Label,
          required: field.address3Required,
        };

        const cityField = {
          typeName: "Field_SingleLineText",
          handle: cityName,
          placeholder: field.cityPlaceholder,
          label: field.cityLabel,
          required: field.cityRequired,
        };

        const stateField = {
          typeName: "Field_SingleLineText",
          handle: stateName,
          placeholder: field.statePlaceholder,
          label: field.stateLabel,
          required: field.stateRequired,
        };

        const zipField = {
          typeName: "Field_SingleLineText",
          handle: zipName,
          placeholder: field.zipPlaceholder,
          label: field.zipLabel,
          required: field.zipRequired,
        };

        const countryField = {
          typeName: "Field_Dropdown",
          handle: countryName,
          placeholder: field.countryPlaceholder,
          label: field.countryLabel,
          required: field.countryRequired,
          options: field.countryOptions,
        };

        return (
          <>
            {field.address1Enabled && (
              <div className="pb-3">
                <FieldGroup field={address1Field} />
              </div>
            )}
            {field.address2Enabled && (
              <div className="pb-3">
                <FieldGroup field={address2Field} />
              </div>
            )}
            {field.address3Enabled && (
              <div className="pb-3">
                <FieldGroup field={address3Field} />
              </div>
            )}
            <div className="pb-3 sm:-mx-2 sm:flex">
              {field.cityEnabled && (
                <div className="sm:flex-1 sm:px-2">
                  <FieldGroup field={cityField} />
                </div>
              )}
              {field.stateEnabled && (
                <div className="sm:flex-1 sm:px-2">
                  <FieldGroup field={stateField} />
                </div>
              )}
            </div>
            <div className="pb-3 sm:-mx-2 sm:flex">
              {field.zipEnabled && (
                <div className="sm:flex-1 sm:px-2">
                  <FieldGroup field={zipField} />
                </div>
              )}
              {field.countryEnabled && (
                <div className="sm:flex-1 sm:px-2">
                  <FieldGroup field={countryField} />
                </div>
              )}
            </div>
          </>
        );
      default:
        console.log("Field Type not configured", field.typeName, field);
        break;
    }
  };

  if (!showField) return null;

  return (
    <div
      className={`relative text-black ${nested ? "" : "pb-8"} ${
        isHidden ? "hidden" : ""
      }`}
    >
      {field.label && labelVisible && (
        <label
          htmlFor={field.handle}
          className={`${labelCss()} ${
            field.typeName == "Field_Address" ? "text-lg" : ""
          }`}
        >
          {field.label}
          {field.required && (
            <span className={instructionsCss()}>(Required)</span>
          )}
          {field.instructions && (
            <span className={instructionsCss()}>{field.instructions}</span>
          )}
        </label>
      )}
      {renderField()}
      {errors && errors[field.handle] && (
        <div className="text-yellow absolute">{errors[field.handle]}</div>
      )}
    </div>
  );
}
