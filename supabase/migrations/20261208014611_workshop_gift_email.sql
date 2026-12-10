-- Workshop tickets booked as a gift get their own email (to the person who booked), instead of the
-- usual workshop booking email.
alter table public.email_templates drop constraint email_templates_key_check;
alter table public.email_templates add constraint email_templates_key_check
  check (key in ('order_received', 'workshop_booking', 'workshop_gift', 'order_posted', 'order_shipped', 'order_ready', 'contact_reply'));

update public.email_templates set position = position + 1 where position >= 2;
insert into public.email_templates (key, name, sent_when, subject, body, position) values
  ('workshop_gift', 'Workshop gift booking', 'As soon as workshop tickets booked as a gift are paid on the website (sent to the person who booked, instead of the usual workshop booking email).',
   'Your gift is booked! – Sorella Cacao',
   E'Hi {first_name},\n\nThank you for gifting a Chocolate Making Workshop to {gift_for}, what a beautiful present!\n\n{workshops}\n\nThe full workshop details will be emailed to you closer to the date, so you can pass them on.\n\nIf you have any questions in the meantime, just reply to this email.\n\nWarmly,\nSarah\nSorella Cacao', 2);
