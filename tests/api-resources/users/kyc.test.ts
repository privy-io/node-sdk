// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { PrivyAPI } from '@privy-io/node/client';

const client = new PrivyAPI({
  appID: 'My App ID',
  appSecret: 'My App Secret',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource kyc', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.users.kyc.list('user_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('initiateLinks: only required params', async () => {
    const responsePromise = client.users.kyc.initiateLinks('user_id', { provider: 'bridge' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('initiateLinks: required and optional params', async () => {
    const response = await client.users.kyc.initiateLinks('user_id', {
      provider: 'bridge',
      client_agreement_id: 'x',
      collect: 'all',
      email: 'dev@stainless.com',
      endorsements: ['sepa'],
      environment: 'production',
      redirect_uri: 'https://example.com',
    });
  });

  // Mock server tests are disabled
  test.skip('initiateTos: only required params', async () => {
    const responsePromise = client.users.kyc.initiateTos('user_id', { provider: 'bridge' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('initiateTos: required and optional params', async () => {
    const response = await client.users.kyc.initiateTos('user_id', {
      provider: 'bridge',
      email: 'dev@stainless.com',
      environment: 'production',
    });
  });

  // Mock server tests are disabled
  test.skip('submit: only required params', async () => {
    const responsePromise = client.users.kyc.submit('user_id', {
      data: {},
      provider: 'bridge',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('submit: required and optional params', async () => {
    const response = await client.users.kyc.submit('user_id', {
      data: {
        account_purpose: 'x',
        account_purpose_other: 'x',
        acting_as_intermediary: true,
        date_of_birth: '7321-69-10',
        email: 'dev@stainless.com',
        employment_status: 'x',
        expected_monthly_payments_usd: 'x',
        first_name: 'x',
        identifying_information: [
          {
            issuing_country: 'xxx',
            type: 'type',
            description: 'description',
            expiration: 'expiration',
            image_back: 'image_back',
            image_front: 'image_front',
            number: 'number',
          },
        ],
        kyc_screen: { result: 'passed', screened_at: '2019-12-27T18:11:19.117Z' },
        last_name: 'x',
        middle_name: 'x',
        most_recent_occupation: 'x',
        nationalities: ['xxx'],
        nonresident_alien_attestation: true,
        ofac_screen: { result: 'passed', screened_at: '2019-12-27T18:11:19.117Z' },
        phone: 'phone',
        residential_address: {
          city: 'x',
          country: 'xxx',
          street_line_1: 'xxxx',
          postal_code: 'x',
          street_line_2: 'x',
          subdivision: 'x',
        },
        source_of_funds: 'x',
        stripe_link_shared_data_id: 'lsd_J!Q0Ok0bzJb7',
        transliterated_first_name: 'x',
        transliterated_last_name: 'x',
        transliterated_middle_name: 'x',
        transliterated_residential_address: {
          city: 'x',
          country: 'xxx',
          street_line_1: 'xxxx',
          postal_code: 'x',
          street_line_2: 'x',
          subdivision: 'x',
        },
        verified_database_at: '2019-12-27T18:11:19.117Z',
        verified_govid_at: '2019-12-27T18:11:19.117Z',
        verified_proof_of_address_at: '2019-12-27T18:11:19.117Z',
      },
      provider: 'bridge',
      client_agreement_id: 'x',
      endorsements: ['sepa'],
      environment: 'production',
    });
  });
});
