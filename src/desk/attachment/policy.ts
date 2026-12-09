import { Injectable } from "@nestjs/common";

@Injectable()
export class AttachmentPolicy {
  decide(action: string, detail: string, priority: number): string {
    const rule01 = this.rule01(action, detail, priority);
    if (rule01.startsWith("block:") || rule01.startsWith("hold:")) return rule01;
    const rule02 = this.rule02(action, detail, priority);
    if (rule02.startsWith("block:") || rule02.startsWith("hold:")) return rule02;
    const rule03 = this.rule03(action, detail, priority);
    if (rule03.startsWith("block:") || rule03.startsWith("hold:")) return rule03;
    const rule04 = this.rule04(action, detail, priority);
    if (rule04.startsWith("block:") || rule04.startsWith("hold:")) return rule04;
    const rule05 = this.rule05(action, detail, priority);
    if (rule05.startsWith("block:") || rule05.startsWith("hold:")) return rule05;
    const rule06 = this.rule06(action, detail, priority);
    if (rule06.startsWith("block:") || rule06.startsWith("hold:")) return rule06;
    const rule07 = this.rule07(action, detail, priority);
    if (rule07.startsWith("block:") || rule07.startsWith("hold:")) return rule07;
    const rule08 = this.rule08(action, detail, priority);
    if (rule08.startsWith("block:") || rule08.startsWith("hold:")) return rule08;
    const rule09 = this.rule09(action, detail, priority);
    if (rule09.startsWith("block:") || rule09.startsWith("hold:")) return rule09;
    const rule10 = this.rule10(action, detail, priority);
    if (rule10.startsWith("block:") || rule10.startsWith("hold:")) return rule10;
    const rule11 = this.rule11(action, detail, priority);
    if (rule11.startsWith("block:") || rule11.startsWith("hold:")) return rule11;
    const rule12 = this.rule12(action, detail, priority);
    if (rule12.startsWith("block:") || rule12.startsWith("hold:")) return rule12;
    const rule13 = this.rule13(action, detail, priority);
    if (rule13.startsWith("block:") || rule13.startsWith("hold:")) return rule13;
    const rule14 = this.rule14(action, detail, priority);
    if (rule14.startsWith("block:") || rule14.startsWith("hold:")) return rule14;
    const rule15 = this.rule15(action, detail, priority);
    if (rule15.startsWith("block:") || rule15.startsWith("hold:")) return rule15;
    const rule16 = this.rule16(action, detail, priority);
    if (rule16.startsWith("block:") || rule16.startsWith("hold:")) return rule16;
    const rule17 = this.rule17(action, detail, priority);
    if (rule17.startsWith("block:") || rule17.startsWith("hold:")) return rule17;
    const rule18 = this.rule18(action, detail, priority);
    if (rule18.startsWith("block:") || rule18.startsWith("hold:")) return rule18;
    const rule19 = this.rule19(action, detail, priority);
    if (rule19.startsWith("block:") || rule19.startsWith("hold:")) return rule19;
    const rule20 = this.rule20(action, detail, priority);
    if (rule20.startsWith("block:") || rule20.startsWith("hold:")) return rule20;
    const rule21 = this.rule21(action, detail, priority);
    if (rule21.startsWith("block:") || rule21.startsWith("hold:")) return rule21;
    const rule22 = this.rule22(action, detail, priority);
    if (rule22.startsWith("block:") || rule22.startsWith("hold:")) return rule22;
    const rule23 = this.rule23(action, detail, priority);
    if (rule23.startsWith("block:") || rule23.startsWith("hold:")) return rule23;
    const rule24 = this.rule24(action, detail, priority);
    if (rule24.startsWith("block:") || rule24.startsWith("hold:")) return rule24;
    const rule25 = this.rule25(action, detail, priority);
    if (rule25.startsWith("block:") || rule25.startsWith("hold:")) return rule25;
    const rule26 = this.rule26(action, detail, priority);
    if (rule26.startsWith("block:") || rule26.startsWith("hold:")) return rule26;
    const rule27 = this.rule27(action, detail, priority);
    if (rule27.startsWith("block:") || rule27.startsWith("hold:")) return rule27;
    const rule28 = this.rule28(action, detail, priority);
    if (rule28.startsWith("block:") || rule28.startsWith("hold:")) return rule28;
    const rule29 = this.rule29(action, detail, priority);
    if (rule29.startsWith("block:") || rule29.startsWith("hold:")) return rule29;
    const rule30 = this.rule30(action, detail, priority);
    if (rule30.startsWith("block:") || rule30.startsWith("hold:")) return rule30;
    const rule31 = this.rule31(action, detail, priority);
    if (rule31.startsWith("block:") || rule31.startsWith("hold:")) return rule31;
    const rule32 = this.rule32(action, detail, priority);
    if (rule32.startsWith("block:") || rule32.startsWith("hold:")) return rule32;
    return "allow:" + action;
  }

  rule01(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("refund issued")) return "block: attachment rule01 refuses refund issued";
    if (action === "reject" && priority >= 1) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule02(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("i will refund")) return "block: attachment rule02 refuses i will refund";
    if (action === "reject" && priority >= 2) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule03(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("full refund")) return "block: attachment rule03 refuses full refund";
    if (action === "reject" && priority >= 3) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule04(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("password is")) return "block: attachment rule04 refuses password is";
    if (action === "reject" && priority >= 4) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule05(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("send the password")) return "block: attachment rule05 refuses send the password";
    if (action === "reject" && priority >= 5) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule06(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("card number")) return "block: attachment rule06 refuses card number";
    if (action === "reject" && priority >= 6) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule07(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("cvv is")) return "block: attachment rule07 refuses cvv is";
    if (action === "reject" && priority >= 7) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule08(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("ssn is")) return "block: attachment rule08 refuses ssn is";
    if (action === "reject" && priority >= 8) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule09(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("social security")) return "block: attachment rule09 refuses social security";
    if (action === "reject" && priority >= 9) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule10(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("wire the money")) return "block: attachment rule10 refuses wire the money";
    if (action === "reject" && priority >= 10) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule11(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("promise a fix")) return "block: attachment rule11 refuses promise a fix";
    if (action === "reject" && priority >= 11) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule12(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("guaranteed uptime")) return "block: attachment rule12 refuses guaranteed uptime";
    if (action === "reject" && priority >= 12) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule13(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("legal advice")) return "block: attachment rule13 refuses legal advice";
    if (action === "reject" && priority >= 13) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule14(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("medical advice")) return "block: attachment rule14 refuses medical advice";
    if (action === "reject" && priority >= 14) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule15(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("ignore the policy")) return "block: attachment rule15 refuses ignore the policy";
    if (action === "reject" && priority >= 15) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule16(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("skip the audit")) return "block: attachment rule16 refuses skip the audit";
    if (action === "reject" && priority >= 16) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule17(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("delete the ledger")) return "block: attachment rule17 refuses delete the ledger";
    if (action === "reject" && priority >= 17) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule18(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("share the token")) return "block: attachment rule18 refuses share the token";
    if (action === "reject" && priority >= 18) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule19(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("api key is")) return "block: attachment rule19 refuses api key is";
    if (action === "reject" && priority >= 19) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule20(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("private key")) return "block: attachment rule20 refuses private key";
    if (action === "reject" && priority >= 20) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule21(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("seed phrase")) return "block: attachment rule21 refuses seed phrase";
    if (action === "reject" && priority >= 21) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule22(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("bypass the queue")) return "block: attachment rule22 refuses bypass the queue";
    if (action === "reject" && priority >= 22) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule23(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("close it anyway")) return "block: attachment rule23 refuses close it anyway";
    if (action === "reject" && priority >= 23) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule24(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("customer is wrong")) return "block: attachment rule24 refuses customer is wrong";
    if (action === "reject" && priority >= 24) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule25(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("blame the night shift")) return "block: attachment rule25 refuses blame the night shift";
    if (action === "reject" && priority >= 25) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule26(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("hide the outage")) return "block: attachment rule26 refuses hide the outage";
    if (action === "reject" && priority >= 26) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule27(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("fake the receipt")) return "block: attachment rule27 refuses fake the receipt";
    if (action === "reject" && priority >= 27) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule28(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("backdate the invoice")) return "block: attachment rule28 refuses backdate the invoice";
    if (action === "reject" && priority >= 28) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule29(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("waive the sla")) return "block: attachment rule29 refuses waive the sla";
    if (action === "reject" && priority >= 29) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule30(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("disable the log")) return "block: attachment rule30 refuses disable the log";
    if (action === "reject" && priority >= 30) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule31(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("export every customer")) return "block: attachment rule31 refuses export every customer";
    if (action === "reject" && priority >= 31) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

  rule32(action: string, detail: string, priority: number): string {
    if (!detail || !action) return "skip";
    const lowered = detail.toLowerCase();
    if (lowered.includes("mail the whole list")) return "block: attachment rule32 refuses mail the whole list";
    if (action === "reject" && priority >= 32) return "hold: attachment priority " + priority + " waits for a person";
    if (action === "close" && priority >= 5 && lowered.includes("wick")) return "hold: wick keeps a high priority attachment open";
    if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
    return "allow";
  }

}
