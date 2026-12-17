import { ZerodhaLesson, ResearchNote } from '@/components/brokerage-research';

export default function PlaybookPage() {
  return <div className="space-y-5">
    <header><p className="text-xs uppercase tracking-widest text-primary">Field notes</p><h1 className="mt-2 font-display text-3xl font-semibold">PM Playbook</h1><p className="mt-2 text-muted-foreground">Use a real case to test a decision you face today.</p></header>
    <ZerodhaLesson />
    <ResearchNote title="Before copying a growth bet" category="Decision checklist" text="Write down the customer segment, the problem and the behavior that would signal success. Add a guardrail for customer harm and one reason the original result might not transfer. Look for a baseline, a comparison group and a clear observation window before calling the bet successful." />
  </div>;
}
