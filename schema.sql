CREATE TABLE customers (

id INTEGER PRIMARY KEY AUTOINCREMENT,

organization_id INTEGER,

name TEXT,
phone TEXT,
email TEXT,

country TEXT,
city TEXT,
area TEXT,
address TEXT,


current_provider TEXT,
package TEXT,
speed_requirement TEXT,
monthly_budget TEXT,

occupation TEXT,
company_name TEXT,
household_size TEXT,


primary_usage TEXT,
work_from_home TEXT,
gaming TEXT,
streaming TEXT,


devices_count TEXT,
router_model TEXT,
wifi_issue TEXT,


lead_status TEXT,
buying_intent TEXT,
pain_points TEXT,
objections TEXT,


payment_method TEXT,
subscription_status TEXT,


conversation_summary TEXT,
important_notes TEXT,


last_interaction TEXT,
next_action TEXT,


created_at DATETIME DEFAULT CURRENT_TIMESTAMP

);
