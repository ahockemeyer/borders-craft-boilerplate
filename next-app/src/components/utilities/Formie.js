import FieldGroup from "@/components/utilities/FormieFieldGroup";
import { getFormDataByHandle } from "@/utilities/craft";
import { Form, Formik } from "formik";
import { useRouter } from "next/router";
import { Fragment, useEffect, useState } from "react";

export const BASE_URL = process.env.NEXT_PUBLIC_CP_URL;

export default function Formie({
  formHandle,
  cart,
  onComplete,
  hideOnSuccess = false,
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [formInitialValues, setFormInitialValues] = useState([]);
  const [form, setForm] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [submitButtonText, setSubmitButtonText] = useState("Submit");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!ready) {
      async function fetchMyAPI() {
        let response = await getFormDataByHandle(formHandle);
        let formInitialValues = {};
        setSubmitButtonText(
          response.formieForm.pages[0].settings.submitButtonLabel,
        );
        response.formieForm.pages.map((page) => {
          page.rows.map((row) => {
            row.rowFields.map((field) => {
              switch (field.typeName) {
                case "Field_Address":
                  formInitialValues[field.handle] = {
                    address1: field.address1DefaultValue ?? "",
                    address2: field.address2DefaultValue ?? "",
                    address3: field.address3DefaultValue ?? "",
                    city: field.cityDefaultValue ?? "",
                    state: field.stateDefaultValue ?? "",
                    zip: field.zipDefaultValue ?? "",
                  };
                  break;
                case "Field_Name":
                  if (field.useMultipleFields) {
                    formInitialValues[field.handle] = {
                      firstName: field.firstNameDefaultValue ?? "",
                      middleName: field.middleNameDefaultValue ?? "",
                      lastName: field.lastNameDefaultValue ?? "",
                    };
                  } else {
                    let queryValue = field.prePopulate ?? null;
                    if (!queryValue) {
                      queryValue = field.queryParameter ?? null;
                    }
                    if (queryValue && getQueryVariable(queryValue)) {
                      formInitialValues[field.handle] =
                        getQueryVariable(queryValue);
                    } else {
                      formInitialValues[field.handle] =
                        field.defaultValue ?? "";
                    }
                  }
                  break;
                default:
                  let queryValue = field.prePopulate ?? null;
                  let defaultValue = "";
                  if (!queryValue) {
                    queryValue = field.queryParameter ?? null;
                  }
                  if (queryValue && getQueryVariable(queryValue)) {
                    defaultValue = getQueryVariable(queryValue);
                  }

                  if (field.defaultOption == "currentUrl") {
                    defaultValue = window.location.href;
                  }

                  if (field.defaultOption == "currentUrl") {
                    defaultValue = window.location.pathname;
                  }

                  formInitialValues[field.handle] = defaultValue;
                  break;
              }
            });
          });
        });
        setForm(response.formieForm);
        setFormInitialValues(formInitialValues);
        // console.log(response.formieForm.pages[0], formInitialValues);
        setReady(true);
        setShowForm(true);
      }
      fetchMyAPI();
    }
  }, [formHandle, ready, setShowForm]);

  async function handleSubmit(values, actions) {
    setSubmitting(true);
    setErrors({});

    const mergedValues = {
      ...values,
      ["cart"]: JSON.stringify(cart),
    };

    try {
      const body = {
        action: "formie/submissions/submit",
        handle: formHandle,
        siteId: form.siteId,
        fields: mergedValues,
      };

      const response = await fetch(BASE_URL, {
        method: "POST",
        body: jsonToFormData(body),
        headers: {
          Accept: "application/json",
        },
      }).then((response) => response.json());

      if (!response.success) {
        setErrors(response.errors);
      }

      if (response.redirectUrl != "") {
        return router.push(response.redirectUrl);
      }

      if (form.settings.submitAction && form.settings.submitAction == "reset") {
        actions.resetForm();
        setSubmitting(false);
        return;
      }

      if (response.success) {
        setShowForm(false);
        if (!hideOnSuccess) {
          setSuccessMessage(response.submitActionMessage);
        }
        onComplete(response);
      }

      setSubmitting(false);
    } catch (error) {
      console.error(error);
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div>
        {successMessage && (
          <div className="prose prose-lg mx-auto mb-4 border-2 border-green-900 bg-green-100 p-4 text-center text-black">
            {successMessage}
          </div>
        )}
        {showForm && (
          <Formik
            enableReinitialize
            initialValues={formInitialValues}
            onSubmit={async (values, actions) => {
              handleSubmit(values, actions);
            }}
          >
            <>
              <Form>
                {form.pages.map((page) => (
                  <div className="page" key={page.id}>
                    {page.rows.map((row) => (
                      <div key={row.id} className="sm:-mx-2 sm:flex">
                        {row.rowFields.map((field) => (
                          <div key={field.id} className="sm:flex-1 sm:px-2">
                            <FieldGroup field={field} errors={errors} />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
                <div className="text-center">
                  <button
                    className="btn btn--black w-full"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitButtonText}
                  </button>
                </div>
              </Form>
            </>
          </Formik>
        )}
      </div>
    </div>
  );
}

function buildFormData(formData, data, parentKey) {
  if (
    data &&
    typeof data === "object" &&
    !(data instanceof Date) &&
    !(data instanceof File)
  ) {
    Object.keys(data).forEach((key) => {
      buildFormData(
        formData,
        data[key],
        parentKey ? `${parentKey}[${key}]` : key,
      );
    });
  } else {
    const value = data == null ? "" : data;
    formData.append(parentKey, value);
  }
}

function jsonToFormData(data) {
  const formData = new FormData();
  buildFormData(formData, data);
  return formData;
}

function getQueryVariable(variable) {
  var query = window.location.search.substring(1);
  var vars = query.split("&");
  for (var i = 0; i < vars.length; i++) {
    var pair = vars[i].split("=");
    if (decodeURIComponent(pair[0]) == variable) {
      return decodeURIComponent(pair[1]);
    }
  }
  return null;
}
