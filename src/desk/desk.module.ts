import { Module, OnModuleInit } from "@nestjs/common";
import { TicketModule } from "./ticket/module";
import { CustomerModule } from "./customer/module";
import { InvoiceModule } from "./invoice/module";
import { PolicyModule } from "./policy/module";
import { DraftModule } from "./draft/module";
import { AuditModule } from "./audit/module";
import { QueueModule } from "./queue/module";
import { NoteModule } from "./note/module";
import { AgentModule } from "./agent/module";
import { ShiftModule } from "./shift/module";
import { ReceiptModule } from "./receipt/module";
import { SessionModule } from "./session/module";
import { PlaybookModule } from "./playbook/module";
import { SlaModule } from "./sla/module";
import { CommentModule } from "./comment/module";
import { OutageModule } from "./outage/module";
import { MacroModule } from "./macro/module";
import { ContactModule } from "./contact/module";
import { WebhookModule } from "./webhook/module";
import { ReportModule } from "./report/module";
import { TagModule } from "./tag/module";
import { AttachmentModule } from "./attachment/module";
import { RefundModule } from "./refund/module";
import { CitationModule } from "./citation/module";
import { MemoryModule } from "./memory/module";
import { HandoffModule } from "./handoff/module";
import { TicketService } from "./ticket/service";
import { CustomerService } from "./customer/service";
import { InvoiceService } from "./invoice/service";
import { PolicyService } from "./policy/service";
import { DraftService } from "./draft/service";
import { AuditService } from "./audit/service";
import { QueueService } from "./queue/service";
import { NoteService } from "./note/service";
import { AgentService } from "./agent/service";
import { ShiftService } from "./shift/service";
import { ReceiptService } from "./receipt/service";
import { SessionService } from "./session/service";
import { PlaybookService } from "./playbook/service";
import { SlaService } from "./sla/service";
import { CommentService } from "./comment/service";
import { OutageService } from "./outage/service";
import { MacroService } from "./macro/service";
import { ContactService } from "./contact/service";
import { WebhookService } from "./webhook/service";
import { ReportService } from "./report/service";
import { TagService } from "./tag/service";
import { AttachmentService } from "./attachment/service";
import { RefundService } from "./refund/service";
import { CitationService } from "./citation/service";
import { MemoryService } from "./memory/service";
import { HandoffService } from "./handoff/service";

@Module({
  imports: [TicketModule, CustomerModule, InvoiceModule, PolicyModule, DraftModule, AuditModule, QueueModule, NoteModule, AgentModule, ShiftModule, ReceiptModule, SessionModule, PlaybookModule, SlaModule, CommentModule, OutageModule, MacroModule, ContactModule, WebhookModule, ReportModule, TagModule, AttachmentModule, RefundModule, CitationModule, MemoryModule, HandoffModule],
})
export class DeskModule implements OnModuleInit {
  constructor(private readonly tickets: TicketService, private readonly customers: CustomerService, private readonly invoices: InvoiceService, private readonly policys: PolicyService, private readonly drafts: DraftService, private readonly audits: AuditService, private readonly queues: QueueService, private readonly notes: NoteService, private readonly agents: AgentService, private readonly shifts: ShiftService, private readonly receipts: ReceiptService, private readonly sessions: SessionService, private readonly playbooks: PlaybookService, private readonly slas: SlaService, private readonly comments: CommentService, private readonly outages: OutageService, private readonly macros: MacroService, private readonly contacts: ContactService, private readonly webhooks: WebhookService, private readonly reports: ReportService, private readonly tags: TagService, private readonly attachments: AttachmentService, private readonly refunds: RefundService, private readonly citations: CitationService, private readonly memorys: MemoryService, private readonly handoffs: HandoffService) {}

  onModuleInit() {
    this.tickets.seed();
    this.customers.seed();
    this.invoices.seed();
    this.policys.seed();
    this.drafts.seed();
    this.audits.seed();
    this.queues.seed();
    this.notes.seed();
    this.agents.seed();
    this.shifts.seed();
    this.receipts.seed();
    this.sessions.seed();
    this.playbooks.seed();
    this.slas.seed();
    this.comments.seed();
    this.outages.seed();
    this.macros.seed();
    this.contacts.seed();
    this.webhooks.seed();
    this.reports.seed();
    this.tags.seed();
    this.attachments.seed();
    this.refunds.seed();
    this.citations.seed();
    this.memorys.seed();
    this.handoffs.seed();
  }
}
