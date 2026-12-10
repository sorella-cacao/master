-- "Send info email" on a workshop date in Orders › Workshops: the full workshop details, emailed to
-- everyone booked in for it, each with their own name.
alter table public.email_templates drop constraint email_templates_key_check;
alter table public.email_templates add constraint email_templates_key_check
  check (key in ('order_received', 'workshop_booking', 'workshop_gift', 'workshop_info', 'order_posted', 'order_shipped', 'order_ready', 'contact_reply'));

update public.email_templates set position = position + 1 where position >= 3;
insert into public.email_templates (key, name, sent_when, subject, body, position) values
  ('workshop_info', 'Workshop details', 'When you press “Send info email” on a workshop date in Orders › Workshops: sent to each person booked in for it (for gifts, the person who booked).',
   'Your chocolate making workshop on {date} – Sorella Cacao',
   E'Hi {first_name},\n\nYour Chocolate Making Workshop is almost here, and I can''t wait to see you!\n\nDate: {date}\nTime: \nWhere: \n\n{workshops}\n\nWhat to bring: \n\nParking: \n\nIf you have any questions, just reply to this email.\n\nWarmly,\nSarah\nSorella Cacao', 3);
