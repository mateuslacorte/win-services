'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { parseServicesOutput } = require('../lib/parse-services');

describe('parseServicesOutput', () => {
  it('parses multiple services from PowerShell JSON array', () => {
    const output = JSON.stringify([
      { Name: 'Spooler', StartName: 'LocalSystem' },
      { Name: 'Themes', StartName: 'LocalSystem' },
    ]);

    const services = parseServicesOutput(output);

    assert.deepEqual(services, [
      { name: 'Spooler', startName: 'LocalSystem' },
      { name: 'Themes', startName: 'LocalSystem' },
    ]);
  });

  it('parses a single service from PowerShell JSON object', () => {
    const output = JSON.stringify({
      Name: 'Spooler',
      StartName: 'LocalSystem',
    });

    const services = parseServicesOutput(output);

    assert.deepEqual(services, [
      { name: 'Spooler', startName: 'LocalSystem' },
    ]);
  });

  it('parses service names with spaces and account names with backslashes', () => {
    const output = JSON.stringify([
      { Name: 'Windows Update', StartName: 'LocalSystem' },
      { Name: 'ValidService', StartName: 'NT AUTHORITY\\LocalService' },
    ]);

    const services = parseServicesOutput(output);

    assert.deepEqual(services, [
      { name: 'Windows Update', startName: 'LocalSystem' },
      { name: 'ValidService', startName: 'NT AUTHORITY\\LocalService' },
    ]);
  });

  it('returns empty array for empty or invalid output', () => {
    assert.deepEqual(parseServicesOutput(''), []);
    assert.deepEqual(parseServicesOutput('   '), []);
    assert.deepEqual(parseServicesOutput('not json'), []);
  });

  it('ignores entries without a name', () => {
    const output = JSON.stringify([
      { Name: 'ValidService', StartName: 'LocalSystem' },
      { StartName: 'LocalSystem' },
    ]);

    const services = parseServicesOutput(output);

    assert.deepEqual(services, [
      { name: 'ValidService', startName: 'LocalSystem' },
    ]);
  });
});
