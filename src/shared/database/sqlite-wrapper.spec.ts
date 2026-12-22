import { DatabaseSync } from 'node:sqlite';
import { SQLiteWrapper } from './sqlite-wrapper.js';

describe('SQLiteWrapper', () => {
    let database: DatabaseSync;
    let wrapper: SQLiteWrapper;

    beforeEach(() => {
        database = new DatabaseSync(':memory:');
        wrapper = new SQLiteWrapper(database);
    });

    afterEach(() => {
        database.close();
    });

    it('executes statements and reads rows with positional parameters', async () => {
        await wrapper.exec('CREATE TABLE entries (id INTEGER PRIMARY KEY, label TEXT)');
        await wrapper.run('INSERT INTO entries (label) VALUES (?)', ['first']);

        expect(await wrapper.get('SELECT * FROM entries WHERE id = ?', [1])).toEqual({
            id: 1,
            label: 'first',
        });
        expect(await wrapper.all('SELECT * FROM entries')).toEqual([
            { id: 1, label: 'first' },
        ]);
        expect(await wrapper.get('SELECT * FROM entries WHERE id = ?', [2])).toBeUndefined();
    });

    it('rejects when a database operation fails', async () => {
        await expect(wrapper.run('INSERT INTO missing_table (label) VALUES (?)', ['value']))
            .rejects.toThrow();
    });
});
