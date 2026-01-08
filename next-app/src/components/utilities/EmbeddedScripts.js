import React, { useEffect } from "react";

const EmbeddedScripts = ({ html, id }) => {
  useEffect(() => {
    // Find and execute all script tags in the HTML
    const scriptTags = document.querySelectorAll(
      `#embedded-content-${id} script`,
    );
    scriptTags.forEach((script) => {
      const newScript = document.createElement("script");
      newScript.src = script.src;
      newScript.type = script.type;
      newScript.id = script.id;

      // Copy all attributes from the old script tag
      [...script.attributes].forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });

      // Remove old script and add new script to DOM
      script.parentNode.replaceChild(newScript, script);
    });
  }, [html, id]);

  return (
    <div
      id={`embedded-content-${id}`}
      dangerouslySetInnerHTML={{ __html: html }}
    ></div>
  );
};

export default EmbeddedScripts;
