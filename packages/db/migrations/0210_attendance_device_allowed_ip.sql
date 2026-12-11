-- QA-D-002. An attendance machine (ZKTeco ADMS push) has no login: its serial number, which is printed on the
-- machine, is all that says which business it belongs to. ADMS machines cannot send a secret, so the control that
-- works with real machines is to pin a machine to the network address it pushes from.
--
-- Opt-in per machine: NULL (every existing machine) keeps today's behaviour, so nothing stops syncing on upgrade.
-- Once set, a hello or push from any other address stores nothing and does not move last_ip.
-- Whether to pin, and whether req.ip is the machine's own address behind your proxy, is the owner's call.
ALTER TABLE "attendance_devices" ADD COLUMN "allowed_ip" varchar(45);
