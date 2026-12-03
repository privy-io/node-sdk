// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { PrivyAPI } from '@privy-io/node/client';

const client = new PrivyAPI({
  appID: 'My App ID',
  appSecret: 'My App Secret',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource intents', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.intents.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.intents.list(
        {
          created_by_id: 'created_by_id',
          current_user_has_signed: 'true',
          cursor: 'x',
          intent_type: 'CONDITION_SET',
          limit: 1,
          pending_member_id: 'pending_member_id',
          resource_id: 'resource_id',
          sort_by: 'created_at_desc',
          status: 'pending',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(PrivyAPI.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('_authorize: only required params', async () => {
    const responsePromise = client.intents._authorize('intent_id', { signature: 'signature', timestamp: 0 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('_authorize: required and optional params', async () => {
    const response = await client.intents._authorize('intent_id', { signature: 'signature', timestamp: 0 });
  });

  // Mock server tests are disabled
  test.skip('createConditionSetItems: only required params', async () => {
    const responsePromise = client.intents.createConditionSetItems('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_items_request_body: [{ value: 'x' }],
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
  test.skip('createConditionSetItems: required and optional params', async () => {
    const response = await client.intents.createConditionSetItems('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_items_request_body: [{ value: 'x', name: 'x' }],
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('createPolicyRule: only required params', async () => {
    const responsePromise = client.intents.createPolicyRule('policy_id', {
      action: 'ALLOW',
      conditions: [
        {
          field: 'to',
          field_source: 'ethereum_transaction',
          operator: 'eq',
          value: 'string',
        },
      ],
      method: 'eth_sendTransaction',
      name: 'x',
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
  test.skip('createPolicyRule: required and optional params', async () => {
    const response = await client.intents.createPolicyRule('policy_id', {
      action: 'ALLOW',
      conditions: [
        {
          field: 'to',
          field_source: 'ethereum_transaction',
          operator: 'eq',
          value: 'string',
        },
      ],
      method: 'eth_sendTransaction',
      name: 'x',
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('deleteConditionSet', async () => {
    const responsePromise = client.intents.deleteConditionSet('xxxxxxxxxxxxxxxxxxxxxxxx');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('deleteConditionSet: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.intents.deleteConditionSet(
        'xxxxxxxxxxxxxxxxxxxxxxxx',
        { 'privy-request-expiry': 'privy-request-expiry' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(PrivyAPI.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('deleteConditionSetItem: only required params', async () => {
    const responsePromise = client.intents.deleteConditionSetItem('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_id: 'xxxxxxxxxxxxxxxxxxxxxxxx',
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
  test.skip('deleteConditionSetItem: required and optional params', async () => {
    const response = await client.intents.deleteConditionSetItem('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_id: 'xxxxxxxxxxxxxxxxxxxxxxxx',
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('deleteKeyQuorum', async () => {
    const responsePromise = client.intents.deleteKeyQuorum('key_quorum_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('deleteKeyQuorum: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.intents.deleteKeyQuorum(
        'key_quorum_id',
        { 'privy-request-expiry': 'privy-request-expiry' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(PrivyAPI.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('deletePolicy', async () => {
    const responsePromise = client.intents.deletePolicy('policy_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('deletePolicy: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.intents.deletePolicy(
        'policy_id',
        { 'privy-request-expiry': 'privy-request-expiry' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(PrivyAPI.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('deletePolicyRule: only required params', async () => {
    const responsePromise = client.intents.deletePolicyRule('rule_id', { policy_id: 'policy_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('deletePolicyRule: required and optional params', async () => {
    const response = await client.intents.deletePolicyRule('rule_id', {
      policy_id: 'policy_id',
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('get', async () => {
    const responsePromise = client.intents.get('intent_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('rawSign: only required params', async () => {
    const responsePromise = client.intents.rawSign('wallet_id', { params: { hash: 'string' } });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('rawSign: required and optional params', async () => {
    const response = await client.intents.rawSign('wallet_id', {
      params: { hash: 'string' },
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('reject', async () => {
    const responsePromise = client.intents.reject('intent_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('rpc: only required params', async () => {
    const responsePromise = client.intents.rpc('wallet_id', {
      method: 'eth_signTransaction',
      params: { transaction: {} },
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
  test.skip('rpc: required and optional params', async () => {
    const response = await client.intents.rpc('wallet_id', {
      method: 'eth_signTransaction',
      params: {
        transaction: {
          authorization_list: [
            {
              chain_id: 'string',
              contract: 'contract',
              nonce: 'string',
              r: 'string',
              s: 'string',
              y_parity: 0,
            },
          ],
          chain_id: 'string',
          data: 'string',
          from: 'from',
          gas_limit: 'string',
          gas_price: 'string',
          max_fee_per_gas: 'string',
          max_priority_fee_per_gas: 'string',
          nonce: 'string',
          to: 'to',
          type: 0,
          value: 'string',
        },
      },
      address: 'address',
      chain_type: 'ethereum',
      wallet_id: 'wallet_id',
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('transfer: only required params', async () => {
    const responsePromise = client.intents.transfer('wallet_id', {
      destination: { address: '0xB00F0759DbeeF5E543Cc3E3B07A6442F5f3928a2' },
      source: { asset: 'ousd', chain: 'tempo' },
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
  test.skip('transfer: required and optional params', async () => {
    const response = await client.intents.transfer('wallet_id', {
      destination: {
        address: '0xB00F0759DbeeF5E543Cc3E3B07A6442F5f3928a2',
        asset: 'asset',
        chain: 'chain',
      },
      source: {
        asset: 'ousd',
        chain: 'tempo',
        amount: '10.5',
      },
      amount: '10.5',
      amount_type: 'exact_input',
      custody_options: {
        initiation: {
          attestations: {
            sca: {
              outcome: 'not_applicable',
              auth_factors: [
                {
                  authenticated_at: '2026-01-15T10:30:00Z',
                  category: 'possession',
                  reference: 'auth_event_123',
                },
                {
                  authenticated_at: '2026-01-15T10:30:00Z',
                  category: 'knowledge',
                  reference: 'auth_event_456',
                },
              ],
            },
          },
          channel: 'other_mobile_payment',
          subchannel: 'remote',
        },
      },
      fee_configuration: { type: 'total_fee_bps', value: 50 },
      nonce: 'xxxxxxxxxxxxxxxxxxxxxxxx',
      reference_id: 'x',
      slippage_bps: 0,
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('updateConditionSetItem: only required params', async () => {
    const responsePromise = client.intents.updateConditionSetItem('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_id: 'xxxxxxxxxxxxxxxxxxxxxxxx',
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
  test.skip('updateConditionSetItem: required and optional params', async () => {
    const response = await client.intents.updateConditionSetItem('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_id: 'xxxxxxxxxxxxxxxxxxxxxxxx',
      name: 'x',
      value: 'x',
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('updateConditionSetItems: only required params', async () => {
    const responsePromise = client.intents.updateConditionSetItems('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_items_request_body: [{ value: 'x' }],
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
  test.skip('updateConditionSetItems: required and optional params', async () => {
    const response = await client.intents.updateConditionSetItems('xxxxxxxxxxxxxxxxxxxxxxxx', {
      condition_set_items_request_body: [{ value: 'x', name: 'x' }],
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('updateKeyQuorum', async () => {
    const responsePromise = client.intents.updateKeyQuorum('key_quorum_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('updatePolicy', async () => {
    const responsePromise = client.intents.updatePolicy('policy_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('updatePolicyRule: only required params', async () => {
    const responsePromise = client.intents.updatePolicyRule('rule_id', {
      policy_id: 'policy_id',
      action: 'ALLOW',
      conditions: [
        {
          field: 'to',
          field_source: 'ethereum_transaction',
          operator: 'eq',
          value: 'string',
        },
      ],
      method: 'eth_sendTransaction',
      name: 'x',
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
  test.skip('updatePolicyRule: required and optional params', async () => {
    const response = await client.intents.updatePolicyRule('rule_id', {
      policy_id: 'policy_id',
      action: 'ALLOW',
      conditions: [
        {
          field: 'to',
          field_source: 'ethereum_transaction',
          operator: 'eq',
          value: 'string',
        },
      ],
      method: 'eth_sendTransaction',
      name: 'x',
      'privy-request-expiry': 'privy-request-expiry',
    });
  });

  // Mock server tests are disabled
  test.skip('updateWallet', async () => {
    const responsePromise = client.intents.updateWallet('wallet_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
