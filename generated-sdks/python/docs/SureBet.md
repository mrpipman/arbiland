# SureBet


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **int** | Identificativo univoco della SureBet | 
**sport** | **str** | Sport della scommessa | 
**league** | **str** | Campionato o lega | 
**event** | **str** | Nome dell&#39;evento sportivo | 
**profit_margin** | **float** | Margine di profitto percentuale | 
**start_time** | **datetime** | Data e ora di inizio dell&#39;evento | 
**legs** | [**List[SureBetLeg]**](SureBetLeg.md) | Lista delle scommesse che compongono l&#39;arbitraggio | 

## Example

```python
from arbiboard_sdk.models.sure_bet import SureBet

# TODO update the JSON string below
json = "{}"
# create an instance of SureBet from a JSON string
sure_bet_instance = SureBet.from_json(json)
# print the JSON string representation of the object
print(SureBet.to_json())

# convert the object into a dict
sure_bet_dict = sure_bet_instance.to_dict()
# create an instance of SureBet from a dict
sure_bet_from_dict = SureBet.from_dict(sure_bet_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


