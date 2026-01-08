# Craft CMS Project

A Craft CMS project using DDEV for local development and Vite for front-end bundling and HMR.

## Features

- [Craft CMS v5](https://craftcms.com/docs/5.x/)
- [DDEV](https://ddev.readthedocs.io/) for local development
- [Digital Ocean Spaces](https://www.digitalocean.com/products/spaces) for external file storage
- [Vite](https://vitejs.dev/) for front-end bundling & HMR
- [Tailwind](https://tailwindcss.com) for utility-first CSS
- Optional [Next.js](https://nextjs.org/) headless integration, enabled by default

## Next.js Headless Integration

### What is Next.js?

Next.js is a React framework for building full-stack web applications. You use React Components to build user interfaces, and Next.js for additional features and optimizations. Next.js comes enabled by default for this project and can be found inside the `next-app` folder.

### What is Headless Mode?

Craft CMS can be used as a headless CMS, meaning your web server handles content management, but an outside application provides the public-facing front end (in this case Next.js). In this model, server-side Twig templates are not used — instead, you’ll use the built-in GraphQL API to fetch content.

### Learn More

- [Craft CMS GraphQL](https://craftcms.com/docs/getting-started-tutorial/more/graphql.html)
- [Learn GraphQL](https://graphql.org/learn/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

### Routing

This project uses the `pages` router for Next.js.

#### App Router vs Pages Router

Next.js has two different routers: the App Router and the Pages Router. The App Router is a newer router that allows you to use React's latest features, such as Server Components and Streaming. The Pages Router is the original Next.js router, which allowed you to build server-rendered React applications and continues to be supported for older Next.js applications.

### Craft CMS Page Previews with Next.js

To preview pages from the CMS make sure each section has the following preview target URL format:

```twig
{{ alias('@previewBaseUrl') }}?sourceUid={canonicalUid}&uri={uri}
```

### Removing Next.js from the project

To stop using the headless mode provided by Craft CMS follow these instructions:

- Delete the `next-app` folder
- Set `headlessMode` to `false` in the `config/general.php` file

## Local Development

### DDEV Setup

To run this project it is recommended to use DDEV. If you don't already have it installed follow [these instructions](https://ddev.readthedocs.io/en/stable/users/install/).

### First Time Setup

1. Delete the base `license.key` file
2. Set your desired project name in the `.ddev/config.yaml` file

#### Installation

In the project directory:

```bash
ddev start
ddev composer install
ddev craft install --username=<project> --email=<email> --password=<password>
ddev launch /admin
```

### Setup An Already Existing Project

In the project directory:

```bash
ddev start
ddev composer install
ddev import-db --file=<file>
ddev launch /admin
```

### Environment Variables

Set your environment variables in the `.env` file.

#### Site

```env
PRIMARY_SITE_NAME=
```

#### Digital Ocean Spaces

For reusing the same Digital Ocean Spaces credentials across projects make sure to change the `SPACES_FOLDER` to a unique value.

```env
SPACES_BASE_URL=
SPACES_KEY_ID=
SPACES_ACCESS_KEY=
SPACES_ENDPOINT=
SPACES_REGION=
SPACES_BUCKET=
SPACES_FOLDER=
```

#### Next.js

First, setup the Craft CMS environment variables in the main `.env` file:

```env
CRAFT_CP_URL=
PREVIEW_BASE_URL=
COOKIE_DOMAIN=
```

Then, setup the Next.js environment variables in `next-app/.env.local`, which are used for the GraphQL API:

```env
NEXT_PUBLIC_API_TOKEN=
NEXT_PUBLIC_API_ENDPOINT=
NEXT_PUBLIC_CP_URL=
```

### Front End

Make sure to use yarn through DDEV to install dependencies and run scripts. You can remove the `ddev` prefix from the commands below by entering ssh using `ddev ssh` and then running the commands from there.

- `ddev yarn install` to install dependencies
- `ddev yarn dev` to start the development server
- `ddev yarn build` to build the production assets
- `ddev yarn watch` to watch for changes and rebuild the production assets

#### Running Next.js

Make sure to use yarn through DDEV from the `next-app` folder to install dependencies and run scripts.

- `ddev yarn install` to install Next.js dependencies
- `ddev yarn dev` to start the Next.js development server
- `ddev yarn build` to build the Next.js production assets
- `ddev yarn start` to preview the Next.js production build. Requires building first
- `ddev yarn preview` is a combination of `ddev yarn build` and `ddev yarn start`
- `ddev yarn lint` to run Next.js linting

Open the development and production servers at `https://project-name.ddev.site:3000`

## Craft CMS Notable Plugins

This project comes with the following Craft plugins pre-installed:

- [CK Editor](https://plugins.craftcms.com/ckeditor) - Rich Text Editor with predefined configs
- [SEOmatic](https://plugins.craftcms.com/seomatic) - used for all SEO related settings
- [Hyper](https://plugins.craftcms.com/hyper) - used for buttons, links and embeds

## Craft CMS Twig Extensions

This project comes with some helper twig extensions:

- `cn()` function for merging Tailwind CSS classes
- `sentenceMerge()` function for creating and merging plain text sentences out of normal text and richtext fields

## Tailwind CSS Plugins

Some of the features of Tailwind CSS come as separate plugins. This project comes with the following plugins pre-installed:

- [Multi](https://github.com/brandonmcconnell/tailwindcss-multi) - group utility classes together
- [Typography](https://github.com/tailwindlabs/tailwindcss-typography) - for typography utilities
- [Container Queries](https://github.com/tailwindlabs/tailwindcss-container-queries) - for responsive container widths
- [Forms](https://github.com/tailwindlabs/tailwindcss-forms) - for form styles reset
- [Scrollbar](https://github.com/adoxography/tailwind-scrollbar) - adds scrollbar utilities
- Custom Plugins - `scrolled:` and `menu:` variants

## Prettier

This project uses [Prettier](https://prettier.io/) to format code. See [Editor Integration](https://prettier.io/docs/en/editors.html) for instructions on how to set it up in your editor.

### Plugins

- [PHP](https://github.com/prettier/plugin-php)
- [Twig](https://github.com/zackad/prettier-plugin-twig)
- [Sort Imports](https://github.com/IanVS/prettier-plugin-sort-imports)
- [CSS Order](https://github.com/Siilwyn/prettier-plugin-css-order)
- [Tailwind](https://github.com/tailwindlabs/prettier-plugin-tailwindcss)
