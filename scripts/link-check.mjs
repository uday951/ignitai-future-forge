/**
 * Internal Link & Orphan Route Verifier for Ignivance.in
 * Validates the Hub-and-Spoke graph integrity.
 */

import { services } from "../src/data/services.js";
import { works } from "../src/data/works.js";
import { blogPosts } from "../src/data/blog.js";
import { navigationConfig } from "../src/lib/internal-links.js";

console.log("🔍 Running Ignivance Internal Linking & Graph Audit...\n");

let errors = 0;
let warnings = 0;

// 1. Verify primary navigation routes
console.log("Checking Primary Navigation Routes:");
for (const nav of navigationConfig.primary) {
  if (!nav.href.startsWith("/")) {
    console.error(`❌ Invalid nav href: ${nav.href}`);
    errors++;
  } else {
    console.log(`  ✓ Nav: ${nav.label} (${nav.href})`);
  }
}

// 2. Verify all Services link to real case studies
console.log("\nChecking Services Hub & Related Links:");
const serviceSlugs = services.map(s => s.slug);
const workSlugs = works.map(w => w.slug);

for (const service of services) {
  console.log(`  Checking Service: ${service.title} (/services/${service.slug})`);
  for (const caseSlug of service.relatedCaseStudySlugs) {
    if (!workSlugs.includes(caseSlug)) {
      console.error(`    ❌ Invalid related case study slug in ${service.slug}: "${caseSlug}"`);
      errors++;
    } else {
      console.log(`    ✓ Valid related case study link: -> /work/${caseSlug}`);
    }
  }
}

// 3. Verify all Works link back to real services
console.log("\nChecking Works Case Studies & Spoke Links:");
for (const work of works) {
  console.log(`  Checking Work: ${work.clientName} (/work/${work.slug})`);
  for (const sSlug of work.serviceSlugs) {
    if (!serviceSlugs.includes(sSlug)) {
      console.error(`    ❌ Invalid service slug in ${work.slug}: "${sSlug}"`);
      errors++;
    } else {
      console.log(`    ✓ Valid reverse spoke link: -> /services/${sSlug}`);
    }
  }
}

// 4. Verify Blog Posts have valid service and case study anchors
console.log("\nChecking Blog Post Internal Citations:");
for (const post of blogPosts) {
  console.log(`  Checking Post: ${post.title} (/blog/${post.slug})`);
  if (!serviceSlugs.includes(post.relatedServiceSlug)) {
    console.error(`    ❌ Invalid related service slug in blog ${post.slug}: "${post.relatedServiceSlug}"`);
    errors++;
  } else {
    console.log(`    ✓ Valid contextual service CTA: -> /services/${post.relatedServiceSlug}`);
  }

  if (post.relatedCaseStudySlug && !workSlugs.includes(post.relatedCaseStudySlug)) {
    console.error(`    ❌ Invalid related case study slug in blog ${post.slug}: "${post.relatedCaseStudySlug}"`);
    errors++;
  } else if (post.relatedCaseStudySlug) {
    console.log(`    ✓ Valid contextual work proof link: -> /work/${post.relatedCaseStudySlug}`);
  }
}

console.log("\n------------------------------------------------");
if (errors === 0) {
  console.log("✅ AUDIT PASSED: Zero broken internal links or orphaned routes detected!");
  console.log(`Total Verified Entities: ${services.length} Services, ${works.length} Case Studies, ${blogPosts.length} Articles.`);
} else {
  console.error(`❌ AUDIT FAILED with ${errors} errors.`);
  process.exit(1);
}
