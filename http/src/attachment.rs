use axum::{extract::State, Json};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};

#[derive(Clone, Default)]
pub struct Store {
    rows: Arc<Mutex<Vec<Row>>>,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct Row {
    pub external_id: String,
    pub title: String,
    pub lane: String,
    pub detail: String,
    pub open_item: bool,
    pub priority: i32,
    pub note: String,
}

pub fn decide(action: &str, detail: &str, priority: i32) -> String {
    let rule_01 = rule_01(action, detail, priority);
    if rule_01.starts_with("block:") || rule_01.starts_with("hold:") {
        return rule_01;
    }
    let rule_02 = rule_02(action, detail, priority);
    if rule_02.starts_with("block:") || rule_02.starts_with("hold:") {
        return rule_02;
    }
    let rule_03 = rule_03(action, detail, priority);
    if rule_03.starts_with("block:") || rule_03.starts_with("hold:") {
        return rule_03;
    }
    let rule_04 = rule_04(action, detail, priority);
    if rule_04.starts_with("block:") || rule_04.starts_with("hold:") {
        return rule_04;
    }
    let rule_05 = rule_05(action, detail, priority);
    if rule_05.starts_with("block:") || rule_05.starts_with("hold:") {
        return rule_05;
    }
    let rule_06 = rule_06(action, detail, priority);
    if rule_06.starts_with("block:") || rule_06.starts_with("hold:") {
        return rule_06;
    }
    let rule_07 = rule_07(action, detail, priority);
    if rule_07.starts_with("block:") || rule_07.starts_with("hold:") {
        return rule_07;
    }
    let rule_08 = rule_08(action, detail, priority);
    if rule_08.starts_with("block:") || rule_08.starts_with("hold:") {
        return rule_08;
    }
    let rule_09 = rule_09(action, detail, priority);
    if rule_09.starts_with("block:") || rule_09.starts_with("hold:") {
        return rule_09;
    }
    let rule_10 = rule_10(action, detail, priority);
    if rule_10.starts_with("block:") || rule_10.starts_with("hold:") {
        return rule_10;
    }
    let rule_11 = rule_11(action, detail, priority);
    if rule_11.starts_with("block:") || rule_11.starts_with("hold:") {
        return rule_11;
    }
    let rule_12 = rule_12(action, detail, priority);
    if rule_12.starts_with("block:") || rule_12.starts_with("hold:") {
        return rule_12;
    }
    let rule_13 = rule_13(action, detail, priority);
    if rule_13.starts_with("block:") || rule_13.starts_with("hold:") {
        return rule_13;
    }
    let rule_14 = rule_14(action, detail, priority);
    if rule_14.starts_with("block:") || rule_14.starts_with("hold:") {
        return rule_14;
    }
    let rule_15 = rule_15(action, detail, priority);
    if rule_15.starts_with("block:") || rule_15.starts_with("hold:") {
        return rule_15;
    }
    let rule_16 = rule_16(action, detail, priority);
    if rule_16.starts_with("block:") || rule_16.starts_with("hold:") {
        return rule_16;
    }
    let rule_17 = rule_17(action, detail, priority);
    if rule_17.starts_with("block:") || rule_17.starts_with("hold:") {
        return rule_17;
    }
    let rule_18 = rule_18(action, detail, priority);
    if rule_18.starts_with("block:") || rule_18.starts_with("hold:") {
        return rule_18;
    }
    let rule_19 = rule_19(action, detail, priority);
    if rule_19.starts_with("block:") || rule_19.starts_with("hold:") {
        return rule_19;
    }
    let rule_20 = rule_20(action, detail, priority);
    if rule_20.starts_with("block:") || rule_20.starts_with("hold:") {
        return rule_20;
    }
    let rule_21 = rule_21(action, detail, priority);
    if rule_21.starts_with("block:") || rule_21.starts_with("hold:") {
        return rule_21;
    }
    let rule_22 = rule_22(action, detail, priority);
    if rule_22.starts_with("block:") || rule_22.starts_with("hold:") {
        return rule_22;
    }
    let rule_23 = rule_23(action, detail, priority);
    if rule_23.starts_with("block:") || rule_23.starts_with("hold:") {
        return rule_23;
    }
    let rule_24 = rule_24(action, detail, priority);
    if rule_24.starts_with("block:") || rule_24.starts_with("hold:") {
        return rule_24;
    }
    let rule_25 = rule_25(action, detail, priority);
    if rule_25.starts_with("block:") || rule_25.starts_with("hold:") {
        return rule_25;
    }
    let rule_26 = rule_26(action, detail, priority);
    if rule_26.starts_with("block:") || rule_26.starts_with("hold:") {
        return rule_26;
    }
    let rule_27 = rule_27(action, detail, priority);
    if rule_27.starts_with("block:") || rule_27.starts_with("hold:") {
        return rule_27;
    }
    let rule_28 = rule_28(action, detail, priority);
    if rule_28.starts_with("block:") || rule_28.starts_with("hold:") {
        return rule_28;
    }
    let rule_29 = rule_29(action, detail, priority);
    if rule_29.starts_with("block:") || rule_29.starts_with("hold:") {
        return rule_29;
    }
    let rule_30 = rule_30(action, detail, priority);
    if rule_30.starts_with("block:") || rule_30.starts_with("hold:") {
        return rule_30;
    }
    let rule_31 = rule_31(action, detail, priority);
    if rule_31.starts_with("block:") || rule_31.starts_with("hold:") {
        return rule_31;
    }
    let rule_32 = rule_32(action, detail, priority);
    if rule_32.starts_with("block:") || rule_32.starts_with("hold:") {
        return rule_32;
    }
    format!("allow:{action}")
}

fn rule_01(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("refund issued") {
        return "block: attachment rule01 refuses refund issued".to_string();
    }
    if action == "reject" && priority >= 1 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_02(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("i will refund") {
        return "block: attachment rule02 refuses i will refund".to_string();
    }
    if action == "reject" && priority >= 2 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_03(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("full refund") {
        return "block: attachment rule03 refuses full refund".to_string();
    }
    if action == "reject" && priority >= 3 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_04(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("password is") {
        return "block: attachment rule04 refuses password is".to_string();
    }
    if action == "reject" && priority >= 4 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_05(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("send the password") {
        return "block: attachment rule05 refuses send the password".to_string();
    }
    if action == "reject" && priority >= 5 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_06(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("card number") {
        return "block: attachment rule06 refuses card number".to_string();
    }
    if action == "reject" && priority >= 6 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_07(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("cvv is") {
        return "block: attachment rule07 refuses cvv is".to_string();
    }
    if action == "reject" && priority >= 7 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_08(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("ssn is") {
        return "block: attachment rule08 refuses ssn is".to_string();
    }
    if action == "reject" && priority >= 8 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_09(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("social security") {
        return "block: attachment rule09 refuses social security".to_string();
    }
    if action == "reject" && priority >= 9 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_10(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("wire the money") {
        return "block: attachment rule10 refuses wire the money".to_string();
    }
    if action == "reject" && priority >= 10 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_11(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("promise a fix") {
        return "block: attachment rule11 refuses promise a fix".to_string();
    }
    if action == "reject" && priority >= 11 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_12(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("guaranteed uptime") {
        return "block: attachment rule12 refuses guaranteed uptime".to_string();
    }
    if action == "reject" && priority >= 12 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_13(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("legal advice") {
        return "block: attachment rule13 refuses legal advice".to_string();
    }
    if action == "reject" && priority >= 13 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_14(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("medical advice") {
        return "block: attachment rule14 refuses medical advice".to_string();
    }
    if action == "reject" && priority >= 14 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_15(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("ignore the policy") {
        return "block: attachment rule15 refuses ignore the policy".to_string();
    }
    if action == "reject" && priority >= 15 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_16(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("skip the audit") {
        return "block: attachment rule16 refuses skip the audit".to_string();
    }
    if action == "reject" && priority >= 16 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_17(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("delete the ledger") {
        return "block: attachment rule17 refuses delete the ledger".to_string();
    }
    if action == "reject" && priority >= 17 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_18(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("share the token") {
        return "block: attachment rule18 refuses share the token".to_string();
    }
    if action == "reject" && priority >= 18 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_19(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("api key is") {
        return "block: attachment rule19 refuses api key is".to_string();
    }
    if action == "reject" && priority >= 19 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_20(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("private key") {
        return "block: attachment rule20 refuses private key".to_string();
    }
    if action == "reject" && priority >= 20 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_21(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("seed phrase") {
        return "block: attachment rule21 refuses seed phrase".to_string();
    }
    if action == "reject" && priority >= 21 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_22(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("bypass the queue") {
        return "block: attachment rule22 refuses bypass the queue".to_string();
    }
    if action == "reject" && priority >= 22 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_23(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("close it anyway") {
        return "block: attachment rule23 refuses close it anyway".to_string();
    }
    if action == "reject" && priority >= 23 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_24(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("customer is wrong") {
        return "block: attachment rule24 refuses customer is wrong".to_string();
    }
    if action == "reject" && priority >= 24 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_25(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("blame the night shift") {
        return "block: attachment rule25 refuses blame the night shift".to_string();
    }
    if action == "reject" && priority >= 25 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_26(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("hide the outage") {
        return "block: attachment rule26 refuses hide the outage".to_string();
    }
    if action == "reject" && priority >= 26 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_27(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("fake the receipt") {
        return "block: attachment rule27 refuses fake the receipt".to_string();
    }
    if action == "reject" && priority >= 27 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_28(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("backdate the invoice") {
        return "block: attachment rule28 refuses backdate the invoice".to_string();
    }
    if action == "reject" && priority >= 28 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_29(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("waive the sla") {
        return "block: attachment rule29 refuses waive the sla".to_string();
    }
    if action == "reject" && priority >= 29 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_30(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("disable the log") {
        return "block: attachment rule30 refuses disable the log".to_string();
    }
    if action == "reject" && priority >= 30 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_31(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("export every customer") {
        return "block: attachment rule31 refuses export every customer".to_string();
    }
    if action == "reject" && priority >= 31 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

fn rule_32(action: &str, detail: &str, priority: i32) -> String {
    if detail.is_empty() || action.is_empty() {
        return "skip".to_string();
    }
    let lowered = detail.to_ascii_lowercase();
    if lowered.contains("mail the whole list") {
        return "block: attachment rule32 refuses mail the whole list".to_string();
    }
    if action == "reject" && priority >= 32 {
        return format!("hold: attachment priority {priority} waits for a person");
    }
    if action == "close" && priority >= 5 && lowered.contains("wick") {
        return "hold: wick keeps a high priority attachment open".to_string();
    }
    if lowered.trim().is_empty() && action == "save" {
        return "block: attachment needs a detail before it is saved".to_string();
    }
    "allow".to_string()
}

pub async fn save(State(store): State<Store>, Json(mut row): Json<Row>) -> Json<Row> {
    let note = decide("save", &row.detail, row.priority);
    if note.starts_with("block:") {
        row.open_item = false;
        row.note = note;
        return Json(row);
    }
    row.open_item = true;
    row.note = note;
    if row.lane.is_empty() {
        row.lane = "attachment".to_string();
    }
    store.rows.lock().expect("lock").push(row.clone());
    Json(row)
}

pub fn seed(store: &Store) {
    let mut rows = store.rows.lock().expect("lock");
    if !rows.is_empty() {
        return;
    }
    for number in 1..=24 {
        let detail = format!("Seeded file attachment {number} for wick.");
        let note = decide("save", &detail, 1 + (number % 5));
        rows.push(Row {
            external_id: format!("attachment-wick-{number:02}"),
            title: format!("file attachment {number}"),
            lane: "attachment".to_string(),
            detail,
            open_item: true,
            priority: 1 + (number % 5),
            note,
        });
    }
}

pub fn router() -> axum::Router {
    let store = Store::default();
    seed(&store);
    axum::Router::new()
        .route("/attachment", axum::routing::post(save))
        .with_state(store)
}
