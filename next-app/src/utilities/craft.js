import {
  ASSET_FRAGMENT,
  FORM_FRAGMENT,
  HYPER_LINK_FRAGMENT,
} from "@/utilities/fragments";

export const apiFetch = async (previewToken = null, query, variables) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_ENDPOINT}${
      previewToken ? `?token=${previewToken}` : ``
    }`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`,
      },
      body: JSON.stringify({
        query: query,
        variables: variables,
      }),
    },
  );

  const data = await response.json();

  if (data.errors) {
    data.errors.map((error) => {
      console.log(`*******ERROR: ${error.message}`);
    });
  }

  return data.data;
};

export async function getAllPaths() {
  const sections = ["pages"];
  const args = {
    section: `${arrayToString(sections)}`,
  };

  return await apiFetch(
    null,
    /* GraphQL */ `
    query pagesSlugQuery {
      entries: entries(${parseArgs(args)}) {
        uri
        sectionHandle
        typeHandle
      }
    }
    `,
  );
}

export async function getGlobals() {
  const data = await apiFetch(
    null,
    /* GraphQL */ `
      query globals {
        globals: entry(section: "globals") {
          ... on globals_Entry {
            id
          }
        }
      }
    `,
  );
  return data ?? null;
}

export async function getPageData(slug, previewToken = null) {
  const uri = slug.join("/");
  const data = await apiFetch(
    previewToken,
    /* GraphQL */ `
      query entryData($slug: [String]) {
        entry(uri: $slug) {
          id
          title
          url
          uri
          sectionHandle
          typeHandle
          slug
          seomatic(asArray: true) {
            metaTitleContainer
            metaTagContainer
            metaLinkContainer
            metaScriptContainer
            metaJsonLdContainer
            metaSiteVarsContainer
          }
          ... on default_Entry {
            id
          }
        }
      }
    `,
    {
      slug: uri,
    },
  );
  return data?.entry ?? null;
}

export async function getEntryCount(section) {
  const { count = 0 } = await apiFetch(
    null,
    /* GraphQL */ `
    query EntryCount {
      count: entryCount(section: "${section}")
    }
    `,
  );

  return count;
}

export async function getFormDataByHandle(handle) {
  const data = await apiFetch(
    null,
    /* GraphQL */ `
    ${FORM_FRAGMENT}
    query Form {
      formieForm(handle: "${handle}") {
        ...FormFragment
      }
    }
  `,
  );

  return data;
}

export async function getSitemapIndexes() {
  const SITEMAP_QUERY = /* GraphQL */ `
    query sitemapIndexs {
      seomatic {
        sitemapIndexes {
          filename
          contents
        }
      }
    }
  `;

  const data = await apiFetch(null, SITEMAP_QUERY);

  return data;
}

export async function getSitemaps() {
  const ALL_SITEMAPS = /* GraphQL */ `
    query sitemaps {
      seomatic {
        sitemaps {
          filename
          contents
        }
      }
    }
  `;

  const data = await apiFetch(null, ALL_SITEMAPS);

  return data.seomatic.sitemaps;
}

function parseArgs(args) {
  return Object.keys(args).reduce((acc, key) => {
    const value = args[key];
    const arg = `${key}: ${
      typeof value === "string" && value[0] !== "$" && value[0] !== "["
        ? `"${value}"`
        : value
    }`;

    return value ? (acc.length ? `${acc}, ${arg}` : arg) : acc;
  }, "");
}

function arrayToString(array) {
  return array.length ? `[${array.map((item) => `"${item}"`).join(", ")}]` : "";
}
