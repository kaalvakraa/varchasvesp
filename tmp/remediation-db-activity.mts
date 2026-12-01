import {createDb} from '../packages/db/dist/index.js';
const p=createDb('postgres://varchasv_owner:varchasv_owner_dev@localhost:5433/varchasv');
try { console.log(await p.client`select state, wait_event_type, wait_event, count(*)::int as connections, max(extract(epoch from (now()-query_start)))::int as max_query_seconds from pg_stat_activity where datname=current_database() and pid<>pg_backend_pid() group by 1,2,3 order by max_query_seconds desc`); } finally {await p.close();}
