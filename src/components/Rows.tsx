// Rows that open one thing: a role or a post, drawn as the kit's row links.
import Link from "next/link";
import type { OpenSourcePackage } from "@/data/openSource";
import type { Project } from "@/data/projects";
import { formatDate, type PostMeta } from "@/lib/writing";
import { Badge } from "./kit";

/** The first letter of a company, for its mark. */
export function initial(company: string) {
  return company.replace(/^Banco /, "").charAt(0);
}

export function RoleRow({ project }: { project: Project }) {
  return (
    <Link className="rowlink" href={`/work/${project.slug}`}>
      <span className="mono">{initial(project.company)}</span>
      <div>
        <span className="rowtop">
          <b>{project.company}</b>
          <span>{project.period}</span>
        </span>
        <span className="rowrole">{project.role}</span>
        <p>{project.summary}</p>
      </div>
      <em aria-hidden="true">›</em>
    </Link>
  );
}

/** Opens the package's page on its registry, in a new tab. */
export function PackageRow({ pkg }: { pkg: OpenSourcePackage }) {
  return (
    <a className="rowlink" href={pkg.href} target="_blank" rel="noopener noreferrer">
      <Badge icon="code" color="var(--brand)" large />
      <div>
        <span className="rowtop">
          <b>{pkg.name}</b>
          <span>{pkg.registry}</span>
        </span>
        <p>{pkg.summary}</p>
      </div>
      <em aria-hidden="true">›</em>
    </a>
  );
}

export function PostRow({ post }: { post: PostMeta }) {
  return (
    <Link className="rowlink" href={`/writing/${post.slug}`}>
      <Badge icon="doc" color="var(--brand)" large />
      <div>
        <span className="rowtop">
          <b>{post.title}</b>
          <span>{formatDate(post.date)}</span>
        </span>
        <p>{post.summary}</p>
      </div>
      <em aria-hidden="true">›</em>
    </Link>
  );
}
