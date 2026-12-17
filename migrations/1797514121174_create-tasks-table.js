
export const shorthands = undefined;

export const up = (pgm) => {
    pgm.sql(`
        CREATE TABLE tasks (
            id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            status TEXT NOT NULL DEFAULT 'pending'
                CHECK (status in ('pending', 'in_progress', 'done')),
            priority TEXT NOT NULL DEFAULT 'medium'
                CHECK (priority in ('low', 'medium', 'high')),
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    
        );
        
        
        `);
};

export const down = (pgm) => {
    pgm.sql(
        ` DROP TABLE tasks;
        `
    );
};


