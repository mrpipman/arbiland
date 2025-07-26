# arbiboard_sdk.SureBetsApi
Official Python SDK for ArbiBoard API

All URIs are relative to *https://api.arbiboard.app*

Method | HTTP request | Description
------------- | ------------- | -------------
[**get_surebets**](SureBetsApi.md#get_surebets) | **GET** /get_surebets | Ottieni SureBets disponibili


# **get_surebets**
> GetSurebets200Response get_surebets(sport=sport, min_profit=min_profit, limit=limit)

Ottieni SureBets disponibili

Recupera tutte le opportunità di arbitraggio attualmente disponibili con filtering avanzato

### Example

* Api Key Authentication (ApiKeyAuth):

```python
import arbiboard_sdk
from arbiboard_sdk.models.get_surebets200_response import GetSurebets200Response
from arbiboard_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://api.arbiboard.app
# See configuration.py for a list of all supported configuration parameters.
configuration = arbiboard_sdk.Configuration(
    host = "https://api.arbiboard.app"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure API key authorization: ApiKeyAuth
configuration.api_key['ApiKeyAuth'] = os.environ["API_KEY"]

# Uncomment below to setup prefix (e.g. Bearer) for API key, if needed
# configuration.api_key_prefix['ApiKeyAuth'] = 'Bearer'

# Enter a context with an instance of the API client
with arbiboard_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = arbiboard_sdk.SureBetsApi(api_client)
    sport = 'football' # str | Filtra per sport specifico (optional)
    min_profit = 2.0 # float | Margine di profitto minimo (%) (optional)
    limit = 50 # int | Numero massimo di risultati (optional) (default to 50)

    try:
        # Ottieni SureBets disponibili
        api_response = api_instance.get_surebets(sport=sport, min_profit=min_profit, limit=limit)
        print("The response of SureBetsApi->get_surebets:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling SureBetsApi->get_surebets: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sport** | **str**| Filtra per sport specifico | [optional] 
 **min_profit** | **float**| Margine di profitto minimo (%) | [optional] 
 **limit** | **int**| Numero massimo di risultati | [optional] [default to 50]

### Return type

[**GetSurebets200Response**](GetSurebets200Response.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | SureBets recuperati con successo |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

