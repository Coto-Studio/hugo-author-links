# Hugo Author Links - Agent Guidelines

## Build/Test Commands
- `hugo server -D` - Start development server with drafts
- `hugo` - Build production site
- `hugo --minify` - Build optimized production site

## Code Style Guidelines

### Front Matter (TOML)
- Use TOML format for front matter
- Include `date`, `title`, and `draft` fields
- Date format: `YYYY-MM-DDTHH:MM:SS-07:00`
- Use kebab-case for filenames, title-case for display titles

### Content Structure
- Place content in `content/` directory
- Use markdown files with `.md` extension
- Follow Hugo's content organization patterns
- Use shortcodes for reusable components

### File Naming
- Content files: kebab-case (e.g., `my-blog-post.md`)
- Directories: kebab-case
- Avoid spaces and special characters

### Hugo Configuration
- Main config in `hugo.toml`
- Use TOML syntax throughout
- Keep baseURL, languageCode, and title in root config