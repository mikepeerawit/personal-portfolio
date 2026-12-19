import PageSection from "@/components/page-section";
import TimelineItem from "@/components/timeline-item";
import { TimelineItem as TimelineItemType } from "@/data/types";
import { OutlineSection } from "@/lib/page-outline";

// A section of the page that is a heading over Timeline Items — work
// experience and education. Items are spread into TimelineItem rather than
// re-listed field by field, so adding a field to a Timeline Item does not mean
// remembering to thread it through here.
//
// The items come in one or more groups. Education is a single unlabelled
// group; Work Experience is the current businesses, then the engineering
// background under a label of its own. `children` is anything the section
// shows after its items, such as the CV link.

type TimelineGroup = {
  label?: string;
  items: readonly TimelineItemType[];
};

type TimelineSectionProps = {
  section: OutlineSection;
  groups: readonly TimelineGroup[];
  children?: React.ReactNode;
};

const TimelineSection = ({ section, groups, children }: TimelineSectionProps) => {
  return (
    <PageSection section={section}>
      <div className="space-y-12">
        {groups.map((group, groupIndex) => (
          <div key={group.label ?? groupIndex}>
            {group.label && (
              <h3 className="mb-6 text-sm font-medium uppercase tracking-wider text-foreground/50">
                {group.label}
              </h3>
            )}
            {group.items.map((item) => (
              <TimelineItem key={`${item.title}-${item.subtitle ?? ""}`} {...item} />
            ))}
          </div>
        ))}
      </div>
      {children}
    </PageSection>
  );
};

export default TimelineSection;
