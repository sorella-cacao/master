-- Automatic replies to the Group bookings and Home schools enquiry forms (instead of the general
-- "Contact form reply").
alter table public.email_templates drop constraint email_templates_key_check;
alter table public.email_templates add constraint email_templates_key_check
  check (key in ('order_received', 'workshop_booking', 'workshop_gift', 'workshop_info', 'order_posted', 'order_shipped', 'order_ready', 'contact_reply', 'group_enquiry', 'homeschool_enquiry'));

insert into public.email_templates (key, name, sent_when, subject, body, position) values
  ('group_enquiry', 'Group booking enquiry reply', 'Straight away, to anyone who sends an enquiry from Workshops › Group bookings.',
   'Thanks for your group booking enquiry – Sorella Cacao',
   E'Hi {first_name},\n\nThank you for your interest in a private chocolate making workshop for your group! We''ve received your enquiry and will be in touch soon with a quote.\n\nWarmly,\nSarah\nSorella Cacao', 8),
  ('homeschool_enquiry', 'Home school enquiry reply', 'Straight away, to anyone who sends an enquiry from Workshops › Home schools.',
   'Thanks for your homeschool workshop enquiry – Sorella Cacao',
   E'Hi {first_name},\n\nThank you for your interest in bringing the magic of chocolate to your homeschool group! We''ve received your enquiry and will be in touch soon with a quote.\n\nWarmly,\nSarah\nSorella Cacao', 9);
