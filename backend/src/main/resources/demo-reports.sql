INSERT INTO reports (id, title, description, building, category, type, status)
VALUES
    (1, 'Lost headphones', 'Black wireless headphones', 'Science Building', 'Electronics', 'LOST', 'OPEN'),
    (2, 'Found water bottle', 'Blue bottle near the entrance', 'Main Library', 'Personal Items', 'FOUND', 'OPEN')
ON CONFLICT DO NOTHING;
